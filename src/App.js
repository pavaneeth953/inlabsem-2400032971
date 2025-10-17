import React, { useState } from "react";
import "./App.css";

const events = [
  { date: "2025-10-05", title: "Team Meeting", description: "Project progress discussion." },
  { date: "2025-10-12", title: "Hackathon", description: "Full-day coding event." },
  { date: "2025-10-17", title: "Presentation", description: "Showcase final results." },
  { date: "2025-10-25", title: "Workshop", description: "Learning React hooks." },
];

function App() {
  const [selectedDate, setSelectedDate] = useState(null);

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handleDateClick = (day) => {
    const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(dateString);
  };

  const eventForDate = events.filter((e) => e.date === selectedDate);

  return (
    <div className="calendar-container">
      <h1>
        Interactive Calendar - {today.toLocaleString("default", { month: "long" })} {year}
      </h1>

      <div className="calendar-grid">
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const hasEvent = events.some((e) => e.date === dateString);
          const isSelected = selectedDate === dateString;

          return (
            <div
              key={day}
              className={`calendar-day ${hasEvent ? "has-event" : ""} ${isSelected ? "selected" : ""}`}
              onClick={() => handleDateClick(day)}
            >
              {day}
            </div>
          );
        })}
      </div>

      <div className="event-section">
        {selectedDate ? (
          eventForDate.length > 0 ? (
            <div>
              <h3>Events on {selectedDate}</h3>
              {eventForDate.map((e, idx) => (
                <div key={idx} className="event-card">
                  <h4>{e.title}</h4>
                  <p>{e.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>No events on this date.</p>
          )
        ) : (
          <p>Select a date to view events.</p>
        )}
      </div>
    </div>
  );
}

export default App;
