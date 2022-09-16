import {
  useAuthState,
  useCreateUserWithEmailAndPassword,
  useSignInWithEmailAndPassword,
} from 'react-firebase-hooks/auth'
import { auth, db, storage } from 'services/firebase'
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
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from 'services/auth.js'

function linkSubComments2Parents(comments) {
  const sub = comments.filter(c => !!c.parentID)
  const parents = comments.filter(c => !c.parentID)

  const _comments = parents.map(p => {
    const _sub = sub.filter(s => s.parentID === p.id)
    return {
      ...p,
      sub: _sub,
    }
  })

  return _comments
}

export function useComments() {
  const { data } = useAuth()
  const { id } = useParams()
  const [comments, setComments] = useState([])
  const finalComments = useMemo(() => {
    return linkSubComments2Parents(comments)
  }, [comments])

  const fetchComments = useCallback(async () => {
    if (data && data.id) {
      console.log(id)
      console.log('get comments for user', data.id)
      const ref = collection(db, 'comments')
      const q = query(ref, where('propertyID', '==', id))
      const querySnapshot = await getDocs(q)
      let _comments = []
      querySnapshot.forEach(doc => {
        _comments.push({
          ...doc.data(),
          id: doc.id,
          createdAt: doc.data().createdAt.toDate(),
        })
      })
      setComments(_comments)
    }
  }, [data, id])

  const add = useCallback(
    async (body, parentID) => {
      const ref = collection(db, 'comments')
      const payload = {
        body,
        userID: data.id,
        username: data.name,
        parentID: parentID ? parentID : null,
        createdAt: new Date(),
        propertyID: id,
      }
      console.log('payload', payload)
      await addDoc(ref, payload)
      fetchComments()
    },
    [data, id]
  )

  useEffect(() => {
    fetchComments()
  }, [data])

  return {
    comments: finalComments,
    add,
  }
}

// username, userID, parentID, body, createdAt,
