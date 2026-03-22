import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDpG3ceOxMUPAVQFj4pmAL37YbyiGUee5Q",
  authDomain: "react-auth-app-34cf9.firebaseapp.com",
  projectId: "react-auth-app-34cf9",
  appId: "1:858162196729:web:b56a1700f111ecee8c3228"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);