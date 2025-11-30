// src/firebase/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCf_z-343V9AVz17g_zIy4EkGOEZTyy6k4",
  authDomain: "kendrapp-784c0.firebaseapp.com",
  projectId: "kendrapp-784c0",
  storageBucket: "kendrapp-784c0.firebasestorage.app",
  messagingSenderId: "389983139756",
  appId: "1:389983139756:web:4cfd0055f7e861fccb2c09",
};

// Inicializar Firebase solo una vez
let app;
let db;

try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
} catch (error) {
  console.error("Error initializing Firebase:", error);
}

export { app, db };