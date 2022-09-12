import {
  useAuthState,
  useCreateUserWithEmailAndPassword,
  useSignInWithEmailAndPassword,
} from 'react-firebase-hooks/auth'
import { auth, db, storage } from './firebase'
import { setDoc, doc, getDoc, collection } from 'firebase/firestore'
import { signOut } from 'firebase/auth'
import { ref as storageRef, getDownloadURL } from 'firebase/storage'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useUploadFile } from 'react-firebase-hooks/storage'
import { useNavigate } from 'react-router-dom'

export function useLogin() {
  const [login, _user, loading, _error] = useSignInWithEmailAndPassword(auth)
  const goto = useNavigate()

  const error = useMemo(() => {
    if (!_error) return null
    if (_error.code === 'auth/user-not-found') return 'User not found'
    if (_error.code === 'auth/wrong-password') return 'Wrong password'
    console.log(_error.code)
    return "Unexpected error, please try again later. We're sorry for the inconvenience."
  }, [_error])

  useEffect(() => {
    if (_user) goto('/profile')
  }, [_user, goto])

  return { login, loading, error }
}

export function useLogout() {
  const logout = useCallback(() => {
    signOut(auth)
  }, [])
  return logout
}

export function useAuth() {
  const [user, loading, error] = useAuthState(auth)
  const [data, setData] = useState(null)
  const isLoggedIn = useMemo(() => {
    return !!user
  }, [])

  useEffect(() => {
    const fn = async () => {
      if (user) {
        // const ref = collection(db, `users/${user.uid}`)
        const ref = collection(db, `users/`, 'test/', '/')
        const _data = await getDoc(ref)
        setData(_data)
      }
    }

    fn()
  }, [user])

  return {
    isLoggedIn,
    data,
    loading,
    error,
  }
}

function useInsert(_collection) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)
  async function insert(id, data) {
    try {
      setLoading(true)
      setError(null)
      setSuccess(false)
      await setDoc(doc(db, _collection, id), data)
      setLoading(false)
      setSuccess(true)
    } catch (error) {
      setLoading(false)
      setError(error)
      setSuccess(false)
    }
  }
  return { loading, error, success, insert }
}

export function useCreateUser() {
  const goto = useNavigate()
  const [create, _user, loading, _error] =
    useCreateUserWithEmailAndPassword(auth)

  const insert = useInsert('users')
  const [data, setData] = useState()

  const error = useMemo(() => {
    if (!_error) return null
    if (_error.code === 'auth/email-already-in-use')
      return 'Email already in use'
    return "Unexpected error, please try again later. We're sorry for the inconvenience."
  }, [_error])

  const [uploadFile, uploading] = useUploadFile()

  function signup(params) {
    setData(params)
    create(params.email, params.password)
  }

  useEffect(() => {
    if (!_user) return
    console.log('User created', _user.user.uid)
    ;(async () => {
      const result = await uploadFile(
        storageRef(
          storage,
          `profile-images/${_user.user.uid}.${data?.image?.type.split('/')[1]}`
        ),
        data.image
      )
      const url = await getDownloadURL(result.ref)
      await insert.insert(_user.user.uid, {
        ...data,
        image: url,
        password: null,
      })
      goto('/login')
    })()
  }, [_user])

  return {
    signup,
    loading: loading || insert.loading || uploading,
    error: error || insert.error,
  }
}
