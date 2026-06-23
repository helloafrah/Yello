import { useState } from "react";
import { auth, db } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);

    await setDoc(doc(db, "users", userCred.user.uid), {
      email,
      username: "",
      currentZone: ""
    });
  };

  const login = async () => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const googleLogin = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);

    const userRef = doc(db, "users", result.user.uid);
    const snap = await getDoc(userRef);

    if (!snap.exists()) {
      await setDoc(userRef, {
        email: result.user.email,
        username: "",
        currentZone: ""
      });
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>YELLO ☀️</h2>

        <input
          style={styles.input}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.primary} onClick={login}>
          Login
        </button>

        <button style={styles.secondary} onClick={signup}>
          Sign Up
        </button>

        <p style={styles.or}>or</p>

        <button style={styles.google} onClick={googleLogin}>
          Continue with Google
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#FFF9DB"
  },

  card: {
    width: 320,
    background: "#fff",
    padding: 25,
    borderRadius: 16,
    border: "1px solid #FDE68A",
    boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
    textAlign: "center"
  },

  title: {
    marginBottom: 20,
    color: "#F59E0B"
  },

  input: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    border: "1px solid #FDE68A",
    marginBottom: 12,
    background: "#FFFDF5",
    outline: "none"
  },

  primary: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    border: "none",
    background: "#FACC15",
    fontWeight: "600",
    marginBottom: 8,
    cursor: "pointer"
  },

  secondary: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    border: "1px solid #FACC15",
    background: "#fff",
    fontWeight: "600",
    cursor: "pointer"
  },

  google: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    border: "none",
    background: "#fde68a",
    fontWeight: "600",
    cursor: "pointer"
  },

  or: {
    margin: "10px 0",
    color: "#6B7280"
  }
};