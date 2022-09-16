import {
  useAuthState,
  useCreateUserWithEmailAndPassword,
  useSignInWithEmailAndPassword,
} from 'react-firebase-hooks/auth'
import { auth, db, storage } from './firebase'
import {
  setDoc,
  doc,
  getDoc,
  getDocs,
  collection,
  addDoc,
  query,
  where,
} from 'firebase/firestore'
import { signOut } from 'firebase/auth'
import { ref as storageRef, getDownloadURL } from 'firebase/storage'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useUploadFile } from 'react-firebase-hooks/storage'
import { useNavigate } from 'react-router-dom'

export function useCreateAds() {
  const insert = useInsert('adds')
  const { data: user } = useAuth()
  const push = useNavigate()
  const [uploadFile, uploading] = useUploadFile()

  console.log({
    user,
  })
  const create = useCallback(
    async data => {
      console.log('data', data)
      const result = await uploadFile(
        storageRef(
          storage,
          `ads-images/${Math.floor(Math.random() * 1000)}.${
            data?.file?.type.split('/')[1]
          }`
        ),
        data.image,
        {
          contentType: 'image/png',
        }
      )
      const url = await getDownloadURL(result.ref)

      console.log({ user })

      delete data.file
      const _data = {
        ...data,
        addImage: url,
        userID: user.id,
        username: user.name + ' ' + user.familyname,
        star: Math.floor(Math.random() * 10),
        userImage: user.image,
        numero: user.number,
      }
      console.log({ _data })
      await insert.insert(null, _data)
      push('/profile')
    },
    [user]
  )

  return {
    loading: insert.loading || uploading,
    error: insert.error,
    create,
  }
}

export function useLogout() {
  const { setData, isLoggedIn } = useAuth()
  const navigate = useNavigate()
  return {
    isLoggedIn,
    logout: useCallback(() => {
      signOut(auth)
      navigate('/login')
      setData(null)
    }, [navigate]),
  }
}

export function useRedirectWhenLoggedIn() {
  const navigate = useNavigate()
  const { isLoggedIn, data } = useAuth()
  useEffect(() => {
    if (isLoggedIn && data) {
      console.log(isLoggedIn, data)
      if (data.role === 'admin') {
        navigate('/admin/dashboard')
      } else {
        navigate('/profile')
      }
    }
  }, [isLoggedIn, data])
}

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

  return { login, loading, error }
}

export function useProtected(role) {
  const { loading, data } = useAuth()

  if (loading) return { loading: true }

  if (!data) {
    return { loading: false, is: null }
  }

  if (role && data.role !== 'admin') {
    return { loading: false, is: null }
  }

  return { loading: false, is: true }
}

export function useGetMyAds() {
  const { loading, data } = useAuth()
  const [adsData, setAds] = useState([])

  const load = useCallback(async () => {
    if (data && !loading) {
      const _ref = collection(db, `adds`)
      console.log('userID', '==', data.id)
      const querySnapshot = await getDocs(
        query(_ref, where('userID', '==', data.id))
      )
      let adds = []
      querySnapshot.forEach(doc => {
        adds.push({ ...doc.data(), id: doc.id })
      })
      setAds(adds)
    }
  }, [loading, data])

  useEffect(() => {
    load()
  }, [loading, data])

  return { loading, data: adsData }
}

export function useAuth() {
  const [user, authLoading, error] = useAuthState(auth)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(null)

  const isLoggedIn = useMemo(() => {
    return !!user
  }, [])

  useEffect(() => {
    const fn = async () => {
      if (user) {
        setLoading(true)
        const ref = doc(db, `users`, user.uid)
        const document = await getDoc(ref)
        const _data = document.data()
        setData({ ..._data, id: user.uid })
        setLoading(false)
      }
    }

    fn()
  }, [user])

  return {
    isLoggedIn,
    data,
    loading: loading || authLoading,
    error,
    setData,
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
      if (id) {
        await setDoc(doc(db, _collection, id), data)
      } else {
        const ref = collection(db, _collection)
        await addDoc(ref, data)
      }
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
