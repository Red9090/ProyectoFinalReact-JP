// src/firebase/firebaseConfig.js
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; 

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDYaN8BMHYZH-IQbvcxSWohj4HRyuZTNOs",
  authDomain: "mi-ecommerce-coder.firebaseapp.com",
  projectId: "mi-ecommerce-coder",
  storageBucket: "mi-ecommerce-coder.firebasestorage.app",
  messagingSenderId: "751684633717",
  appId: "1:751684633717:web:12c8afb9bec863d205e43c",
  measurementId: "G-DYE0FG2QL0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app); 

// Exportar db para usar en componentes
export default db; 