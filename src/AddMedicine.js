
import React, { useState } from "react";

function AddMedicine({ user, onAdded }) {
  const [medicineName, setMedicineName] = useState("");
  const [dosage, setDosage] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/medicines", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          medicineName, dosage, date, time, notes,
          status: "Pending",
          user: user.id
        })
      });

      const data = await res.json();

      if (res.ok) {
        alert("Medicine added!");
        setMedicineName("");
        setDosage("");
        setDate("");
        setTime("");
        setNotes("");
        onAdded();
      } else {
        alert(data.error || "Could not add medicine");
      }
    } catch {
      alert("Server connection failed");
    }
  };

  return (
    <section>
      <h2>Add Medicine</h2>
      <form onSubmit={handleAdd}>
        <input placeholder="Medicine Name"
          value={medicineName}
          onChange={e => setMedicineName(e.target.value)}
          required />

        <input placeholder="Dosage"
          value={dosage}
          onChange={e => setDosage(e.target.value)}
          required />

        <input type="date" value={date}
          onChange={e => setDate(e.target.value)}
          required />

        <input type="time" value={time}
          onChange={e => setTime(e.target.value)}
          required />

        <textarea placeholder="Notes"
          value={notes}
          onChange={e => setNotes(e.target.value)} />

        <button type="submit">Add Medicine</button>
      </form>
    </section>
  );
}

export default AddMedicine;
