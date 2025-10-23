import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBmgG-nWuhc0bwYfPux0H5mgSNE_mW6huc",
  authDomain: "e-commerce-27994.firebaseapp.com",
  projectId: "e-commerce-27994",
  storageBucket: "e-commerce-27994.firebasestorage.app",
  messagingSenderId: "210739745777",
  appId: "1:210739745777:web:3a42d06ed73e7e9ed56a50",
  measurementId: "G-E32T845VXV"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Error signing in with Google:", error);
    throw error;
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error signing out:", error);
    throw error;
  }
};
