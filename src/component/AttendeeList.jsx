import React from "react";

function AttendeeList({ attendees }) {
  return (
    <ul>
      {attendees.length === 0 ? (
        <p>No attendees registered</p>
      ) : (
        attendees.map((attendee) => <li key={attendee.id}>{attendee.name}</li>)
      )}
    </ul>
  );
}

export default AttendeeList;
