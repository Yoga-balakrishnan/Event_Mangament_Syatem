import React, { useState } from "react";

function CreateEvent({ onAddEvent }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;
    onAddEvent({ id: Date.now(), title });
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "15px" }}>
      <input
        type="text"
        placeholder="Enter event name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit" style={{ marginLeft: "10px" }}>Add Event</button>
    </form>
  );
}

export default CreateEvent;
