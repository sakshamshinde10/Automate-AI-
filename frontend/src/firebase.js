import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "ai-automation-f49a6.firebaseapp.com",
  projectId: "ai-automation-f49a6",
  storageBucket: "ai-automation-f49a6.firebasestorage.app",
  messagingSenderId: "136969690790",
  appId: "1:136969690790:web:d3e8e6169316e2ff975e67"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)
 
export const googleProvider = new GoogleAuthProvider()