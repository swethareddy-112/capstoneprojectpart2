
import React, { useState } from "react";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      const data = await res.json();
      alert(data.message || data.error);
    } catch {
      alert("Server connection failed");
    }
  };

  return (
    <section>
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required />

        <input type="email" placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required />

        <input type="password" placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required />

        <button type="submit">Register</button>
      </form>
    </section>
  );
}

export default Register;
