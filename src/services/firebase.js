import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: 'AIzaSyBivQk7CXEOCNJlVqT9XKAXUrxYBjowcz4',
  authDomain: 'stage-3ea80.firebaseapp.com',
  projectId: 'stage-3ea80',
  storageBucket: 'stage-3ea80.appspot.com',
  messagingSenderId: '101765895568',
  appId: '1:101765895568:web:9c1fc45d6a240cfe254f15',
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
