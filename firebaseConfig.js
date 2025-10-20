// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBQzDQsWJvhEv7GZFU5S_mSgqmSt2Yn_Ww",
    authDomain: "wayfinder-96f8c.firebaseapp.com",
    projectId: "wayfinder-96f8c",
    storageBucket: "wayfinder-96f8c.firebasestorage.app",
    messagingSenderId: "401128742009",
    appId: "1:401128742009:web:fbccb96f616e168a9f88a8",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);
