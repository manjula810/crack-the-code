





// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBXG605TzP8N6yCEokolRNdc2OpasIl2AI",
  authDomain: "food-ordering-system8.firebaseapp.com",
  projectId: "food-ordering-system8",
  storageBucket: "food-ordering-system8.firebasestorage.app",
  messagingSenderId: "590801478040",
  appId: "1:590801478040:web:6a809370890cbc16820bed"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);













