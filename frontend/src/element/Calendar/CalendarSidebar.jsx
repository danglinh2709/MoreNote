import React from "react";
import "./Calendar.css";

function CalendarSidebar({ selectedDate, onDateClick }) {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="calendar-sidebar">
      <h3>September 2025</h3>
      <div className="calendar-dates">
        {days.map((day) => {
          const date = new Date(2025, 8, day);
          return (
            <div
              key={day}
              className={`calendar-date ${
                selectedDate.getDate() === day ? "selected" : ""
              }`}
              onClick={() => onDateClick(date)}
            >
              {day}
            </div>
          );
        })}
      </div>
      <div className="calendar-connect">
        <button>Connect Google</button>
        <button>Connect Outlook</button>
      </div>
    </div>
  );
}

export default CalendarSidebar;
