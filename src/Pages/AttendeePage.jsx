import React, { useState } from "react";

function AttendeePage() {
  const [attendees, setAttendees] = useState([]);
  const [name, setName] = useState("");
  const [event, setEvent] = useState("");

  const handleAddAttendee = (e) => {
    e.preventDefault();
    if (!name || !event) return;
    const newAttendee = { id: Date.now(), name, event };
    setAttendees([...attendees, newAttendee]);
    setName("");
    setEvent("");
  };

  return (
    <div>
      <h2>👥 Attendees</h2>

      {/* Attendee Form */}
      <form onSubmit={handleAddAttendee} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Attendee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ marginRight: "10px" }}
        />
        <input
          type="text"
          placeholder="Event Registered"
          value={event}
          onChange={(e) => setEvent(e.target.value)}
          required
          style={{ marginRight: "10px" }}
        />
        <button type="submit">Add Attendee</button>
      </form>

      {/* Attendee List */}
      <ul>
        {attendees.length === 0 ? (
          <p>No attendees yet. Add one above!</p>
        ) : (
          attendees.map((a) => (
            <li key={a.id}>
              {a.name} (Registered for: {a.event})
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default AttendeePage;
