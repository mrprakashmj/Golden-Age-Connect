import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  "projectId": "goldenageconnect",
  "appId": "1:384215859987:web:7ca76b0a6fe825701150e6",
  "storageBucket": "goldenageconnect.firebasestorage.app",
  "apiKey": "AIzaSyCRGRTOX4GosrwPcGHyrZ2uCEvpXVXPwnQ",
  "authDomain": "goldenageconnect.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "384215859987"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
