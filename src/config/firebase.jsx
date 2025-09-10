// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore"
import { getStorage } from "firebase/storage"


const firebaseConfig = {
  apiKey: "AIzaSyD1nRfD-bDE6W3hdK8gKz87R6uU_iH0sW4",
  authDomain: "we-authfy.firebaseapp.com",
  projectId: "we-authfy",
  storageBucket: "we-authfy.firebasestorage.app",
  messagingSenderId: "470893241061",
  appId: "1:470893241061:web:231631274490176da7ea0c",
  measurementId: "G-1K1PTCW8B9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);