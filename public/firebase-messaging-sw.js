// public/firebase-messaging-sw.js
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

const firebaseConfig = {
    apiKey: "AIzaSyAfFsGrBQx6SpD2F5ZsDoVIKSuBesOw0eo",
    authDomain: "pinjam-buku-app.firebaseapp.com",
    projectId: "pinjam-buku-app",
    storageBucket: "pinjam-buku-app.firebasestorage.app",
    messagingSenderId: "1082894883718",
    appId: "1:1082894883718:web:dccc3cbea3f2b88f002a07",
    measurementId: "G-LGJD75PS3D"
};

// 2. Initialize Firebase di Service Worker
firebase.initializeApp(firebaseConfig);

// 3. Retrieve messaging handler
const messaging = firebase.messaging();

// 4. Handle Background Notification
messaging.onBackgroundMessage((payload) => {
    console.log('Notifikasi masuk (Background):', payload);

    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: '/vite.svg' // Ganti dengan icon logo Anda jika ada
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});