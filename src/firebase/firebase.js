import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDC-lD-qQ1dduItUHoKS3M6OTcvmpOxgJs",
  authDomain: "event-management-dbe55.firebaseapp.com",
  projectId: "event-management-dbe55",
  storageBucket: "event-management-dbe55.firebasestorage.app",
  messagingSenderId: "87143460196",
  appId: "1:87143460196:web:f348c52ac5573efcdede71"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);