import { useEffect, useState } from "react";
import { db, auth } from "./firebase";
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  getDoc
} from "firebase/firestore";

const zoneMap = {
  "Mayuri": ["Mayuri", "Academic Block 1", "MPH", "UB", "Parcel Area"],
  "UB": ["UB", "Mayuri", "Academic Block 1", "MPH", "Parcel Area"],
  "Academic Block 1": ["Academic Block 1", "Mayuri", "MPH", "UB", "Parcel Area"],
  "MPH": ["MPH", "Mayuri", "Academic Block 1", "UB", "Main Gate", "Parcel Area"],
  "Main Gate": ["Main Gate", "MPH", "Mayuri", "Academic Block 1", "UB"],

  "Parcel Area": [
    "Parcel Area",
    "MPH",
    "Mayuri",
    "Academic Block 1",
    "UB",
    "Main Gate"
  ],

  "Special Block": [
    "Special Block",
    "Academic Block 2",
    "Block 1 (Boys Hostel)",
    "Block 2 (Boys Hostel)"
  ],

  "Academic Block 2": [
    "Academic Block 2",
    "Special Block"
  ]
};

export default function RequestFeed({ zone }) {
  const [requests, setRequests] = useState([]);
  const [tab, setTab] = useState("available");

  const userId = auth.currentUser?.uid;

  // Accept request
  const acceptRequest = async (id) => {
    const userRef = doc(db, "users", userId);
    const snap = await getDoc(userRef);

    const runnerName = snap.exists()
      ? snap.data().username
      : "Runner";

    await updateDoc(doc(db, "requests", id), {
      status: "accepted",
      runnerId: userId,
      runnerName
    });
  };

  // Update status
  const updateStatus = async (id, newStatus) => {
    await updateDoc(doc(db, "requests", id), {
      status: newStatus
    });
  };

  // Cancel logic
  const cancelRequest = async (id, role) => {
    if (role === "runner") {
      await updateDoc(doc(db, "requests", id), {
        status: "open",
        runnerId: null,
        runnerName: null
      });
    } else {
      await updateDoc(doc(db, "requests", id), {
        status: "cancelled"
      });
    }
  };

  // Real-time
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "requests"), (snapshot) => {
      const data = snapshot.docs.map((docItem) => ({
        id: docItem.id,
        ...docItem.data()
      }));
      setRequests(data);
    });

    return () => unsubscribe();
  }, []);

  const normalize = (z) => z?.toLowerCase().trim();

  const available = requests.filter((r) => {
    if (r.status !== "open") return false;

    const userZone = normalize(zone);
    const pickup = normalize(r.pickupZone);

    if (pickup === userZone) return true;

    const nearby = zoneMap[zone] || [];
    return nearby.map(normalize).includes(pickup);
  });

  const myRequests = requests.filter((r) => r.userId === userId);
  const accepted = requests.filter((r) => r.runnerId === userId);

  const renderCard = (req) => (
    <div key={req.id} style={styles.card}>
      <h3>{req.item}</h3>

      <p style={styles.subText}>
        📍 {req.pickupZone} → {req.dropZone}
      </p>

      <p style={styles.money}>₹{req.fee}</p>

      {tab === "my" && (
        <p>
          {req.status === "open" && "🟡 Waiting for a runner"}
          {req.status === "accepted" &&
            `🟠 Accepted by ${req.runnerName || "runner"}`}
          {req.status === "picked" &&
            `🔵 ${req.runnerName || "Runner"} picked your order`}
          {req.status === "delivered" && "🟢 Delivered"}
          {req.status === "cancelled" && "❌ Cancelled"}
        </p>
      )}

      <div style={styles.buttonRow}>
        {tab === "available" && (
          <button style={styles.primary} onClick={() => acceptRequest(req.id)}>
            Accept
          </button>
        )}

        {tab === "my" &&
          (req.status === "open" || req.status === "accepted") && (
            <button
              style={styles.danger}
              onClick={() => cancelRequest(req.id, "user")}
            >
              Cancel
            </button>
          )}

        {tab === "accepted" && req.status === "accepted" && (
          <button
            style={styles.primary}
            onClick={() => updateStatus(req.id, "picked")}
          >
            Picked
          </button>
        )}

        {tab === "accepted" && req.status === "picked" && (
          <button
            style={styles.primary}
            onClick={() => updateStatus(req.id, "delivered")}
          >
            Delivered
          </button>
        )}

        {tab === "accepted" &&
          (req.status === "accepted" || req.status === "picked") && (
            <button
              style={styles.danger}
              onClick={() => cancelRequest(req.id, "runner")}
            >
              Cancel
            </button>
          )}
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      <h2>Requests</h2>

      {/* 🔥 PILL TABS */}
      <div style={styles.tabsContainer}>
        {[
          { key: "available", label: "Available" },
          { key: "my", label: "My Requests" },
          { key: "accepted", label: "Accepted" }
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            style={{
              ...styles.tab,
              ...(tab === t.key ? styles.activeTab : {})
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      {tab === "available" && available.map(renderCard)}
      {tab === "my" && myRequests.map(renderCard)}
      {tab === "accepted" && accepted.map(renderCard)}
    </div>
  );
}

// 🎨 STYLES
const styles = {
  container: {
    padding: 20,
    background: "#f8fafc",
    minHeight: "100vh"
  },

  tabsContainer: {
    display: "flex",
    background: "#e5e7eb",
    borderRadius: 12,
    padding: 4,
    marginBottom: 20
  },

  tab: {
    flex: 1,
    padding: "8px",
    border: "none",
    borderRadius: 10,
    background: "transparent",
    cursor: "pointer",
    fontSize: 14
  },

  activeTab: {
    background: "#ffffff",
    fontWeight: "600",
    boxShadow: "0 1px 4px rgba(0,0,0,0.1)"
  },

  card: {
    background: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    border: "1px solid #e5e7eb"
  },

  subText: {
    color: "#6b7280",
    margin: "5px 0"
  },

  money: {
    fontWeight: "bold"
  },

  buttonRow: {
    marginTop: 10,
    display: "flex",
    gap: 10
  },

  primary: {
    background: "#6366f1",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: 8,
    cursor: "pointer"
  },

  danger: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: 8,
    cursor: "pointer"
  }
};