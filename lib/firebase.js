// lib/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase config (from Firebase console)
const firebaseConfig = {
  apiKey: "AIzaSyCwGhNunxqAHAh4hqvyRXkedfD4HEn7qRQ",
  authDomain: "tavvasmart.firebaseapp.com",
  projectId: "tavvasmart",
  storageBucket: "tavvasmart.firebasestorage.app",
  messagingSenderId: "1028886655033",
  appId: "1:1028886655033:web:069d7e04fb9c84e9c45de8",
  measurementId: "G-SGQ7Q1LP2X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firestore (ready to use later)
export const db = getFirestore(app);
