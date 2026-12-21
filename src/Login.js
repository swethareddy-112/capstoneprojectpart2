
import React, { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("user", JSON.stringify(data.data));
        onLogin(data.data);
        alert("Login successful!");
      } else {
        alert(data.error || "Login failed");
      }
    } catch {
      alert("Server connection failed");
    }
  };

  return (
    <section>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required />

        <input type="password" placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required />

        <button type="submit">Login</button>
      </form>
    </section>
  );
}

export default Login;
