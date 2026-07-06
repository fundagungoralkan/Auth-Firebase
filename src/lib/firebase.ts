import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  type Auth,
} from "firebase/auth";

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

let _app: FirebaseApp | null = null;
let _auth: Auth | null = null;

function ensure() {
  if (typeof window === "undefined") return null;
  if (!config.apiKey) return null;
  if (!_app) {
    _app = getApps()[0] ?? initializeApp(config);
    _auth = getAuth(_app);
  }
  return _auth;
}

export function getFirebaseAuth(): Auth | null {
  return ensure();
}

export const googleProvider = new GoogleAuthProvider();
