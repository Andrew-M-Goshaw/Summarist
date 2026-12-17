// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDr7g_4H7chJGJm77R8l3Ch6VsKWcjFH0k",
  authDomain: "fir-practice-90d53.firebaseapp.com",
  projectId: "fir-practice-90d53",
  storageBucket: "fir-practice-90d53.firebasestorage.app",
  messagingSenderId: "328795238902",
  appId: "1:328795238902:web:c7faf64260201a99ab17d7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);