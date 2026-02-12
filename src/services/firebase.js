// Firebase Configuration and Initialization
// Using CDN-loaded Firebase SDK with compat API (vanilla JS compatible)

const firebaseConfig = {
  apiKey: "AIzaSyArEXQ2-zYbkdK4euV0dXfnR52c8n_EBGM",
  authDomain: "glory-tower.firebaseapp.com",
  projectId: "glory-tower",
  storageBucket: "glory-tower.firebasestorage.app",
  messagingSenderId: "902101674573",
  appId: "1:902101674573:web:671d46b723c2fdef0d0a04",
  measurementId: "G-XHGMJDL6LD"
};

// Wait for Firebase SDK to load, then initialize
function initializeFirebase() {
  try {
    if (typeof firebase === 'undefined') {
      console.error('Firebase SDK not loaded');
      setTimeout(initializeFirebase, 100);
      return;
    }

    const app = firebase.initializeApp(firebaseConfig);
    const auth = firebase.auth();
    const db = firebase.firestore();
    const storage = firebase.storage ? firebase.storage() : null;

    // Set persistence
    auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)
      .catch((error) => console.error('Persistence error:', error));

    // Make auth, db, storage, and firebase globally available
    window.firebase = firebase;
    window.auth = auth;
    window.db = db;
    window.storage = storage;

    console.log('Firebase initialized successfully:', { 
      auth: !!window.auth, 
      db: !!window.db, 
      storage: !!window.storage,
      firebase: !!window.firebase 
    });
  } catch (error) {
    console.error('Firebase initialization error:', error);
  }
}

// Initialize Firebase
initializeFirebase();
