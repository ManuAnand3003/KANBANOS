import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YAIzaSyDi_Qfx4dtUOQSxOuFL4cVGwY26tMeRHrE",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "tasktrek-de223",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "Y682734805427",
  appId: "1:682734805427:web:e6392f8302eaad062b6bc6"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };