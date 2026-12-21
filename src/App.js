
import React, { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./Navbar";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import AddMedicine from "./AddMedicine";
import EditMedicine from "./EditMedicine";

function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  const [medicines, setMedicines] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchMedicines = async () => {
    try {
      const res = await fetch("http://localhost:5000/medicines");
      const data = await res.json();

      if (res.ok && user) {
        setMedicines(data.filter(m =>
          m.user === user.id || m.user?._id === user.id
        ));
      }
    } catch {
      alert("Server connection failed");
    }
  };

  useEffect(() => {
    if (user) fetchMedicines();
  }, [user]);

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setMedicines([]);
    setEditing(null);
  };

  return (
    <div className="container">
      <Navbar user={user} onLogout={logout} />

      <div className="account-section">
        <Login onLogin={setUser} />
        <Register />
      </div>

      {user && (
        <>
          <h2>Welcome, {user.name}</h2>

          <AddMedicine
            user={user}
            onAdded={fetchMedicines}
          />

          {editing && (
            <EditMedicine
              medicine={editing}
              onUpdated={() => {
                setEditing(null);
                fetchMedicines();
              }}
              onCancel={() => setEditing(null)}
            />
          )}

          <Dashboard
            medicines={medicines}
            onEdit={setEditing}
            onDelete={async id => {
              await fetch(`http://localhost:5000/medicines/${id}`, {
                method: "DELETE"
              });
              fetchMedicines();
            }}
            onTaken={async id => {
              await fetch(`http://localhost:5000/medicines/${id}/taken`, {
                method: "PATCH"
              });
              fetchMedicines();
            }}
          />
        </>
      )}
    </div>
  );
}

export default App;
