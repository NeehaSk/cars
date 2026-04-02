// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";       // ✅ THIS WAS MISSING
// import { getFirestore } from "firebase/firestore";

// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyAIuT9jrXC1JPoN1F7L1VTuG79YfotioCQ",
//   authDomain: "aurora-cars-53cd0.firebaseapp.com",
//   projectId: "aurora-cars-53cd0",
//   storageBucket: "aurora-cars-53cd0.firebasestorage.app",
//   messagingSenderId: "579418278328",
//   appId: "1:579418278328:web:85c7aa7e6350d93469274d"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// export const auth = getAuth(app);   // ✅ NOW IT WORKS
// export const db = getFirestore(app);
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
  getAuth,
  setPersistence,
  browserSessionPersistence
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAIuT9jrXC1JPoN1F7L1VTuG79YfotioCQ",
  authDomain: "aurora-cars-53cd0.firebaseapp.com",
  projectId: "aurora-cars-53cd0",
  storageBucket: "aurora-cars-53cd0.firebasestorage.app",
  messagingSenderId: "579418278328",
  appId: "1:579418278328:web:85c7aa7e6350d93469274d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth
export const auth = getAuth(app);

// 🔒 IMPORTANT FIX (prevents ghost login)
setPersistence(auth, browserSessionPersistence);

// Firestore
export const db = getFirestore(app);
