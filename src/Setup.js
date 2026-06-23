import { useState } from "react";
import { auth, db } from "./firebase";
import { doc, updateDoc } from "firebase/firestore";

export default function Setup({ setUsername, onNext }) {
  const [usernameInput, setUsernameInput] = useState("");

  const save = async () => {
    if (!usernameInput) return alert("Enter username");

    await updateDoc(doc(db, "users", auth.currentUser.uid), {
      username: usernameInput
    });

    setUsername(usernameInput);
    onNext();
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Pick a Username ✨</h2>

        <input
          style={styles.input}
          placeholder="e.g. snack_queen"
          onChange={(e) => setUsernameInput(e.target.value)}
        />

        <button style={styles.button} onClick={save}>
          Continue →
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
    marginBottom: 15,
    background: "#FFFDF5"
  },

  button: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    border: "none",
    background: "#FACC15",
    fontWeight: "600",
    cursor: "pointer"
  }
};