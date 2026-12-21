
import React, { useState, useEffect } from "react";

function EditMedicine({ medicine, onUpdated, onCancel }) {
  const [form, setForm] = useState({
    medicineName: "",
    dosage: "",
    date: "",
    time: "",
    notes: ""
  });

  useEffect(() => {
    setForm({
      medicineName: medicine.medicineName || "",
      dosage: medicine.dosage || "",
      date: medicine.date
        ? new Date(medicine.date).toISOString().slice(0, 10)
        : "",
      time: medicine.time || "",
      notes: medicine.notes || ""
    });
  }, [medicine]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async e => {
    e.preventDefault();

    try {
      const res = await fetch(
        `http://localhost:5000/medicines/${medicine._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("Medicine updated!");
        onUpdated();
      } else {
        alert(data.error || "Update failed");
      }
    } catch {
      alert("Server connection failed");
    }
  };

  return (
    <section>
      <h2>Edit Medicine</h2>

      <form onSubmit={handleUpdate}>
        <input name="medicineName" value={form.medicineName}
          onChange={handleChange} required />

        <input name="dosage" value={form.dosage}
          onChange={handleChange} required />

        <input type="date" name="date" value={form.date}
          onChange={handleChange} required />

        <input type="time" name="time" value={form.time}
          onChange={handleChange} required />

        <textarea name="notes" value={form.notes}
          onChange={handleChange} />

        <button type="submit">Update</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </form>
    </section>
  );
}

export default EditMedicine;
