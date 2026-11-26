import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

// Firebase configuration from environment variables or safe defaults
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.apiKey !== 'YOUR_FIREBASE_API_KEY' &&
  firebaseConfig.projectId
);

let app = null;
let auth = null;
let googleProvider = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
    auth = getAuth(app);
    googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: 'select_account' });
  } catch (err) {
    console.warn('[Firebase] Initialization error:', err.message);
  }
}

/**
 * Sign in with Google using Firebase Popup
 * Falls back to an interactive simulated profile if keys are not yet configured in .env
 */
export const signInWithGoogle = async () => {
  if (isFirebaseConfigured && auth && googleProvider) {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      return {
        email: user.email,
        displayName: user.displayName || user.email.split('@')[0],
        photoURL: '',
        uid: user.uid,
      };
    } catch (error) {
      console.error('[Firebase] Google sign-in failed:', error);
      throw error;
    }
  }

  // Graceful Demo / Zero-Config Google Mode if user hasn't added API keys yet
  return {
    email: 'google.member@zalawadisuthartrust.org',
    displayName: 'શ્રી જીગ્નેશભાઈ સુથાર (Google User)',
    photoURL: '',
    uid: 'firebase_demo_' + Date.now(),
    isDemo: true,
  };
};

export const firebaseSignOut = async () => {
  if (auth) {
    try {
      await signOut(auth);
    } catch (e) {
      // Ignore
    }
  }
};

export { auth, googleProvider };
