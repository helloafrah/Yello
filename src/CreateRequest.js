import { useState } from "react";
import { auth, db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";

export default function CreateRequest() {
  const [item, setItem] = useState("");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [fee, setFee] = useState("");

  const createRequest = async () => {
    if (!item || !pickup || !drop || !fee) {
      alert("Fill all fields");
      return;
    }

    await addDoc(collection(db, "requests"), {
      item,
      pickupZone: pickup,
      dropZone: drop,
      fee,
      status: "open",
      userId: auth.currentUser.uid
    });

    setItem("");
    setPickup("");
    setDrop("");
    setFee("");
  };

  return (
    <div style={styles.card}>
      <h3>Create Request</h3>

      <input
        style={styles.input}
        placeholder="Item"
        value={item}
        onChange={(e) => setItem(e.target.value)}
      />

      {/* ✅ PICKUP DROPDOWN */}
      <select
        style={styles.input}
        value={pickup}
        onChange={(e) => setPickup(e.target.value)}
      >
        <option value="">Pickup Zone</option>
        <option value="Mayuri">Mayuri</option>
        <option value="UB">UB</option>
        <option value="Main Gate">Main Gate</option>
        <option value="Parcel Area">Parcel Area</option>
        <option value="Special Block">Special Block</option>
        <option value="Academic Block 1">Academic Block 1</option>
        <option value="Academic Block 2">Academic Block 2</option>
      </select>

      {/* ✅ DROP DROPDOWN */}
      <select
        style={styles.input}
        value={drop}
        onChange={(e) => setDrop(e.target.value)}
      >
        <option value="">Drop Zone</option>
        <option value="Mayuri">Mayuri</option>
        <option value="UB">UB</option>
        <option value="Main Gate">Main Gate</option>
        <option value="Parcel Area">Parcel Area</option>
        <option value="Special Block">Special Block</option>
        <option value="Academic Block 1">Academic Block 1</option>
        <option value="Academic Block 2">Academic Block 2</option>
      </select>

      <input
        style={styles.input}
        placeholder="Fee ₹"
        value={fee}
        onChange={(e) => setFee(e.target.value)}
      />

      <button style={styles.button} onClick={createRequest}>
        Post Request
      </button>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    padding: 15,
    borderRadius: 14,
    marginBottom: 20,
    border: "1px solid #FDE68A"
  },

  input: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    border: "1px solid #FDE68A",
    marginBottom: 12,
    fontSize: 14,
    background: "#FFFDF5"
  },

  button: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    border: "none",
    background: "#FACC15",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: 15
  }
};