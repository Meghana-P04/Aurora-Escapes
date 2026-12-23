import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyATutV1kwGrHLBFTZlNyR2QYcD8MRq59co",
  authDomain: "aurora-escapes-34366.firebaseapp.com",
  projectId: "aurora-escapes-34366",
  storageBucket: "aurora-escapes-34366.firebasestorage.app",
  messagingSenderId: "1078246958637",
  appId: "1:1078246958637:web:e90e1249e51a2bb7b0faa4"
};

const missing = Object.entries(firebaseConfig)
  .filter(([, value]) => !value)
  .map(([key]) => key);

if (missing.length) {
  console.warn(`Missing Firebase environment values: ${missing.join(", ")}`);
}

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
