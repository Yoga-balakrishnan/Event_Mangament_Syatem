import React, { useState } from "react";

function EventPage() {
  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!title || !date) return;
    const newEvent = { id: Date.now(), title, date };
    setEvents([...events, newEvent]);
    setTitle("");
    setDate("");
  };

  return (
    <div>
      <h2>📅 Events</h2>

      {/* Event Form */}
      <form onSubmit={handleAddEvent} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ marginRight: "10px" }}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          style={{ marginRight: "10px" }}
        />
        <button type="submit">Add Event</button>
      </form>

      {/* Event List */}
      <ul>
        {events.length === 0 ? (
          <p>No events yet. Add one above!</p>
        ) : (
          events.map((event) => (
            <li key={event.id}>
              <strong>{event.title}</strong> — {event.date}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default EventPage;
