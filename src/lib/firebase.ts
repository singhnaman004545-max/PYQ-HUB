import { initializeApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

let app: FirebaseApp | undefined;
let auth: Auth | undefined;

// Check if API key is present and not the placeholder from .env.example
const isConfigured = firebaseConfig.apiKey && 
                    firebaseConfig.apiKey !== "YOUR_FIREBASE_API_KEY" &&
                    !firebaseConfig.apiKey.includes("YOUR_FIREBASE");

if (isConfigured) {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
  } catch (error) {
    console.error('Firebase initialization error:', error);
  }
} else {
  console.warn('Firebase API key is missing or invalid. Authentication will be disabled.');
  console.warn('Please set VITE_FIREBASE_API_KEY in your .env file or environment variables.');
}

export { app, auth };
