import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCd2JaTJrrQ7APflebNOTsIfMCP6b64j_M",
  authDomain: "cafeteria-dublin.firebaseapp.com",
  projectId: "cafeteria-dublin",
  storageBucket: "cafeteria-dublin.firebasestorage.app",
  messagingSenderId: "727158130122",
  appId: "1:727158130122:web:a562e95a310ab2be903b33",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
