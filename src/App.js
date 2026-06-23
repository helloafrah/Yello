import { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { doc, getDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";

import Login from "./Login";
import Setup from "./Setup";
import ZoneSelect from "./ZoneSelect";
import RequestFeed from "./RequestFeed";
import CreateRequest from "./CreateRequest";

function App() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState(null);
  const [zone, setZone] = useState(localStorage.getItem("zone") || null);
  const [step, setStep] = useState("login");

  useEffect(() => {
    const unsub = auth.onAuthStateChanged(async (u) => {
      setUser(u);

      if (!u) {
        setStep("login");
        return;
      }

      const snap = await getDoc(doc(db, "users", u.uid));

      if (snap.exists()) {
        const data = snap.data();
        setUsername(data.username);

        const savedZone = localStorage.getItem("zone");

        if (data.username && data.username.trim() !== "") {
          if (savedZone) {
            setStep("app"); // ✅ skip everything
          } else {
            setStep("zone");
          }
        } else {
          setStep("setup"); // first time only
        }
      }
    });

    return () => unsub();
  }, []);

  const logout = async () => {
    await signOut(auth);
    setUser(null);
    setUsername(null);
    setZone(null);
    localStorage.removeItem("zone");
    setStep("login");
  };

  if (step === "login") return <Login onNext={() => setStep("setup")} />;

  if (step === "setup")
    return (
      <Setup
        setUsername={setUsername}
        onNext={() => setStep("zone")}
      />
    );

  if (step === "zone")
    return (
      <ZoneSelect
        setZone={setZone}
        onNext={() => setStep("app")}
        onBack={() => setStep("setup")}
      />
    );

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>YELLO ☀️</h2>

          <div style={styles.right}>
            <span style={styles.zone}>{zone}</span>

            <button style={styles.smallBtn} onClick={() => setStep("zone")}>
              Change
            </button>

            <button style={styles.logout} onClick={logout}>
              Logout
            </button>
          </div>
        </div>

        <CreateRequest />
        <RequestFeed />
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#FFF9DB",
    display: "flex",
    justifyContent: "center"
  },
  container: {
    width: "100%",
    maxWidth: 500,
    padding: 20
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20
  },
  title: {
    color: "#F59E0B"
  },
  right: {
    display: "flex",
    gap: 8,
    alignItems: "center"
  },
  zone: {
    background: "#FEF3A7",
    padding: "6px 10px",
    borderRadius: 10,
    fontSize: 12
  },
  smallBtn: {
    background: "#FACC15",
    border: "none",
    padding: "5px 8px",
    borderRadius: 6,
    cursor: "pointer"
  },
  logout: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "5px 8px",
    borderRadius: 6,
    cursor: "pointer"
  }
};

export default App;