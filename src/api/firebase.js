import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAliqf0fob96lrC3y6Fe3oR0MdtjIWfb9g",
  authDomain: "medichain-c6446.firebaseapp.com",
  projectId: "medichain-c6446",
  storageBucket: "medichain-c6446.firebasestorage.app",
  messagingSenderId: "481980669592",
  appId: "1:481980669592:web:41a17d692b330937b57aed"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
