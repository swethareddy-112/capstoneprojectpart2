
import React from "react";

function Navbar({ user, onLogout }) {
  return (
    <header>
      <h1>💊 Medicine Reminder</h1>
      {user && (
        <button onClick={onLogout}>Logout</button>
      )}
    </header>
  );
}

export default Navbar;
