// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
    getAuth,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
    signOut,
    onAuthStateChanged
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAfFsGrBQx6SpD2F5ZsDoVIKSuBesOw0eo",
    authDomain: "pinjam-buku-app.firebaseapp.com",
    projectId: "pinjam-buku-app",
    storageBucket: "pinjam-buku-app.firebasestorage.app",
    messagingSenderId: "1082894883718",
    appId: "1:1082894883718:web:dccc3cbea3f2b88f002a07",
    measurementId: "G-LGJD75PS3D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

// Auth functions
export const loginUser = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
};

export const registerUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
};

export const resetPassword = (email) => {
    return sendPasswordResetEmail(auth, email);
};

export const logoutUser = () => {
    return signOut(auth);
};

// Export instances
export { app, auth, db, onAuthStateChanged };