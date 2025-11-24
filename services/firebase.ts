// services/firebase.ts

// Import the functions you need from the Firebase SDKs
import { initializeApp, FirebaseApp } from "firebase/app";

// Import specific services you're using:
// 1. Firebase Authentication
import { getAuth, Auth } from "firebase/auth";
// 2. Cloud Firestore
import { getFirestore, Firestore } from "firebase/firestore";

// Your web app's Firebase configuration (This is YOUR config!)
const firebaseConfig = {
  apiKey: "AIzaSyBs8JKmDTX9S2q2_L_c9pDjcSbvmqxKz0k",
  authDomain: "gabinas-management.firebaseapp.com",
  projectId: "gabinas-management",
  storageBucket: "gabinas-management.firebasestorage.app",
  messagingSenderId: "434852879888",
  appId: "1:434852879888:web:85f6eeb56ba861e689b495",
  measurementId: "G-DV5J2E09EB" // This is for Google Analytics, good to keep!
};

// Initialize Firebase
const app: FirebaseApp = initializeApp(firebaseConfig);

// Get and export the Firebase services you need
export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);

// You can also export the app instance itself if needed
export default app;

// Note: If you plan to use Analytics later, you would add:
// import { getAnalytics } from "firebase/analytics";
// export const analytics = getAnalytics(app);
