import { useState } from "react";

export default function ZoneSelect({ setZone, onNext, onBack }) {
  const [selected, setSelected] = useState("");

  const confirm = () => {
    if (!selected) return alert("Select zone");

    localStorage.setItem("zone", selected);
    setZone(selected);
    onNext();
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Where are you? 📍</h2>

        <select
          style={styles.select}
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
        >
          <option value="">Select Zone</option>
          <option value="Mayuri">Mayuri</option>
          <option value="UB">UB</option>
          <option value="Main Gate">Main Gate</option>
          <option value="Parcel Area">Parcel Area</option>
          <option value="Special Block">Special Block</option>
          <option value="Academic Block 1">Academic Block 1</option>
          <option value="Academic Block 2">Academic Block 2</option>
          <option value="Block 1 (Girls Hostel)">Block 1 (Girls Hostel)</option>
          <option value="Block 2 (Girls Hostel)">Block 2 (Girls Hostel)</option>
          <option value="Block 1 (Boys Hostel)">Block 1 (Boys Hostel)</option>
          <option value="Block 2 (Boys Hostel)">Block 2 (Boys Hostel)</option>
        </select>

        <button style={styles.primary} onClick={confirm}>
          Continue →
        </button>

        <button style={styles.back} onClick={onBack}>
          ← Back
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

  select: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    border: "1px solid #FDE68A",
    marginBottom: 15,
    background: "#FFFDF5",
    fontSize: 14,
    outline: "none",
    cursor: "pointer"
  },

  primary: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    border: "none",
    background: "#FACC15",
    fontWeight: "600",
    cursor: "pointer",
    marginBottom: 8
  },

  back: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    border: "1px solid #E5E7EB",
    background: "#fff",
    cursor: "pointer"
  }
};