importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyB5QCm1_h8aViCIXbg1f1kl_FK72fr3twM",
  authDomain: "mf-team-coaching.firebaseapp.com",
  projectId: "mf-team-coaching",
  storageBucket: "mf-team-coaching.firebasestorage.app",
  messagingSenderId: "65555517900",
  appId: "1:65555517900:web:f62bad5072cfd29df88d69"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notificationTitle = payload.notification?.title || 'Notificación';
  const notificationOptions = {
    body: payload.notification?.body || 'Tienes una notificación nueva',
    icon: '/logo.png',
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});
