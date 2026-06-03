import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCx-LVSreaZrA9S_JsANWDrkfn_mT7lBzo",
  authDomain: "sukiixyz-b2455.firebaseapp.com",
  projectId: "sukiixyz-b2455",
  storageBucket: "sukiixyz-b2455.firebasestorage.app",
  messagingSenderId: "627142976092",
  appId: "1:627142976092:web:7d5a2ac9e9a291c87dbc99",
  measurementId: "G-31NMJ80PEB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
