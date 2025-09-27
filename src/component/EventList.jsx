import React from "react";

function EventList({ events }) {
  return (
    <ul>
      {events.length === 0 ? (
        <p>No events available</p>
      ) : (
        events.map((event) => <li key={event.id}>{event.title}</li>)
      )}
    </ul>
  );
}

export default EventList;
