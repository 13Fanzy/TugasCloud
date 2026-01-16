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

//  Import module Messaging
import { getMessaging, getToken, onMessage } from "firebase/messaging";

// Your web app's Firebase configuration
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

// Inisialisasi Messaging
const messaging = getMessaging(app);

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

//  Fungsi meminta izin Notifikasi & Ambil Token
export const requestNotificationPermission = async () => {
    try {
        const permission = await Notification.requestPermission();
        if (permission === "granted") {
            const token = await getToken(messaging, {
                vapidKey: "BMVLtn-R511wcdYMooNlr_iRNil11XzN3LAL4j8XN8oIeJmiWDOjEA3jeBzsHK5NvC6cNhf-URfsI5aOoyE6LMA"
            });
            console.log("FCM Token Anda:", token);
            return token;
        } else {
            console.log("Izin notifikasi ditolak.");
            return null;
        }
    } catch (error) {
        console.error("Error mendapatkan token:", error);
        return null;
    }
};

export { app, auth, db, messaging, onMessage, onAuthStateChanged };