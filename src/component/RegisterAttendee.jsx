import React, { useState } from "react";

function RegisterAttendee({ onRegister }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;
    onRegister({ id: Date.now(), name });
    setName("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "15px" }}>
      <input
        type="text"
        placeholder="Enter attendee name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit" style={{ marginLeft: "10px" }}>Register</button>
    </form>
  );
}

export default RegisterAttendee;
