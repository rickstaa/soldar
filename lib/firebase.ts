import { getApp, getApps, initializeApp, type FirebaseApp, type FirebaseOptions } from "firebase/app";
import { getAuth, GoogleAuthProvider, type Auth } from "firebase/auth";

const firebaseEnv = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const missingFirebaseKeys = Object.entries(firebaseEnv)
  .filter(([, value]) => !value)
  .map(([key]) => {
    switch (key) {
      case "apiKey":
        return "NEXT_PUBLIC_FIREBASE_API_KEY";
      case "authDomain":
        return "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN";
      case "projectId":
        return "NEXT_PUBLIC_FIREBASE_PROJECT_ID";
      case "storageBucket":
        return "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET";
      case "messagingSenderId":
        return "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID";
      case "appId":
        return "NEXT_PUBLIC_FIREBASE_APP_ID";
      default:
        return key;
    }
  });

const firebaseConfig: FirebaseOptions | null = missingFirebaseKeys.length ? null : (firebaseEnv as FirebaseOptions);

export function getFirebaseApp(): FirebaseApp | null {
  if (!firebaseConfig) return null;
  if (getApps().length) return getApp();
  return initializeApp(firebaseConfig);
}

export function getFirebaseAuth(): Auth | null {
  const app = getFirebaseApp();
  if (!app) return null;
  return getAuth(app);
}

export function getGoogleProvider() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  return provider;
}

export function getFirebaseConfigStatus() {
  return {
    missingKeys: missingFirebaseKeys,
    isConfigured: !missingFirebaseKeys.length,
  } as const;
}
