import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCPG6sQvTo2qCub-WTPHkw0547zPFId_N4",
  authDomain: "yello-app-0000.firebaseapp.com",
  projectId: "yello-app-0000",
  storageBucket: "yello-app-0000.firebasestorage.app",
  messagingSenderId: "93786029357",
  appId: "1:93786029357:web:973f42151739007df527a4",
  measurementId: "G-02HZ4E566V"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);