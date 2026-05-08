// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCZAu6OeIgdxxwQqtom-2vzxA6YsDvob0M",
  authDomain: "curly-rebel.firebaseapp.com",
  projectId: "curly-rebel",
  storageBucket: "curly-rebel.firebasestorage.app",
  messagingSenderId: "808613267277",
  appId: "1:808613267277:web:e7e72d6d67783622b31904",
  measurementId: "G-G7S9YNB37X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app, 'curly1');
