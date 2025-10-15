// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBWKmZyP_jCLoCvMzV74BNcyGmnoW0oGh0",
  authDomain: "email-password-auth-4ff61.firebaseapp.com",
  projectId: "email-password-auth-4ff61",
  storageBucket: "email-password-auth-4ff61.firebasestorage.app",
  messagingSenderId: "400988681379",
  appId: "1:400988681379:web:6be457c0516649d5d3bb16",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
