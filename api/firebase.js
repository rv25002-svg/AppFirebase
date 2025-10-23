// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCdHjcFgPaKiHQDs-e684l6cfWzpQkUDxQ",
  authDomain: "appnoticias-2ed29.firebaseapp.com",
  projectId: "appnoticias-2ed29",
  storageBucket: "appnoticias-2ed29.firebasestorage.app",
  messagingSenderId: "856253235987",
  appId: "1:856253235987:web:dd4b06f33cecccf08f90e6",
  measurementId: "G-BF5S29N5EP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Inicializar y exportar servicios
export const auth = getAuth(app);  // autenticar
export const db = getFirestore(app); // base de datos
export const storage = getStorage(app); // archivos
export { app };