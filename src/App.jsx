import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import EventPage from "./Pages/EventPage";
import AttendeePage from "./Pages/AttendeePage";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🎉 Event Management System</h1>

      {/* Navigation */}
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/events" style={{ marginRight: "15px" }}>Events</Link>
        <Link to="/attendees">Attendees</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/events" element={<EventPage />} />
        <Route path="/attendees" element={<AttendeePage />} />
        <Route path="*" element={<h2>Welcome! Pick a page 👆</h2>} />
      </Routes>
    </div>
  );
}

export default App;
