// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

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