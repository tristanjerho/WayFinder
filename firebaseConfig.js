import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBQzDQsWJvhEv7GZFU5S_mSgqmSt2Yn_Ww",
  authDomain: "wayfinder-96f8c.firebaseapp.com",
  projectId: "wayfinder-96f8c",
  storageBucket: "wayfinder-96f8c.appspot.com",
  messagingSenderId: "401128742009",
  appId: "1:401128742009:web:fbccb96f616e168a9f88a8",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
