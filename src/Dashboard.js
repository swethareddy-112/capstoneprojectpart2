
import React from "react";

function Dashboard({ medicines, onEdit, onDelete, onTaken }) {
  return (
    <section>
      <h2>Medicine Dashboard</h2>

      {medicines.length === 0 && <p>No medicines added yet.</p>}

      {medicines.map(m => (
        <div className="medicine-card" key={m._id}>
          <h3>{m.medicineName}</h3>
          <p>Dosage: {m.dosage}</p>
          <p>Date: {new Date(m.date).toLocaleDateString()}</p>
          <p>Time: {m.time}</p>
          <p>Status: {m.status}</p>
          <p>Notes: {m.notes}</p>

          {m.status !== "Taken" && (
            <button onClick={() => onTaken(m._id)}>
              Mark as Taken
            </button>
          )}

          <button onClick={() => onEdit(m)}>Edit</button>
          <button onClick={() => onDelete(m._id)}>Delete</button>
        </div>
      ))}
    </section>
  );
}

export default Dashboard;
