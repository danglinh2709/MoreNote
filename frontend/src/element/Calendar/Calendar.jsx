import React, { useState } from "react";
import CalendarSidebar from "./CalendarSidebar.jsx";
import EventPopup from "./EventPopup.jsx";

import "./Calendar.css";

function Calendar() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState("day"); // day | week | month
  const [showEventPopup, setShowEventPopup] = useState(false);
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Meeting with team",
      time: "10:00",
      date: "2025-09-09",
      color: "#4a90e2",
      repeat: "none",
    },
    {
      id: 2,
      title: "Finish report",
      time: "14:00",
      date: "2025-09-09",
      color: "#e24a4a",
      repeat: "none",
    },
  ]);

  const handleDateClick = (date) => setSelectedDate(date);

  const filteredEvents = events.filter((e) => {
    const eventDate = new Date(e.date);
    if (viewMode === "day") {
      return eventDate.toDateString() === selectedDate.toDateString();
    } else if (viewMode === "week") {
      const startOfWeek = new Date(selectedDate);
      startOfWeek.setDate(selectedDate.getDate() - selectedDate.getDay());
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      return eventDate >= startOfWeek && eventDate <= endOfWeek;
    } else if (viewMode === "month") {
      return (
        eventDate.getMonth() === selectedDate.getMonth() &&
        eventDate.getFullYear() === selectedDate.getFullYear()
      );
    }
  });

  const handleUpdateEventTime = (id, newTime) => {
    setEvents(
      events.map((ev) => (ev.id === id ? { ...ev, time: newTime } : ev))
    );
  };

  return (
    <div className="calendar-container">
      <CalendarSidebar
        selectedDate={selectedDate}
        onDateClick={handleDateClick}
      />

      <div className="calendar-main">
        <div className="calendar-header">
          <h2>{selectedDate.toDateString()}</h2>
          <div className="view-buttons">
            <button onClick={() => setViewMode("day")}>Day</button>
            <button onClick={() => setViewMode("week")}>Week</button>
            <button onClick={() => setViewMode("month")}>Month</button>
          </div>
          <button
            className="btn-newevent"
            onClick={() => setShowEventPopup(true)}
          >
            New Event
          </button>
        </div>

        {/* Day View Timeline */}
        {viewMode === "day" && (
          <div className="calendar-timeline">
            {Array.from({ length: 24 }, (_, hour) => (
              <div key={hour} className="calendar-hour">
                <span className="hour-label">{hour}:00</span>
                <div className="hour-line"></div>
                {filteredEvents
                  .filter((e) =>
                    e.time.startsWith(hour.toString().padStart(2, "0"))
                  )
                  .map((event) => (
                    <div
                      key={event.id}
                      className="event-block"
                      style={{ backgroundColor: event.color }}
                    >
                      {event.title}
                    </div>
                  ))}
              </div>
            ))}
          </div>
        )}

        {/* Week & Month View */}
        {(viewMode === "week" || viewMode === "month") && (
          <div className="calendar-events">
            {filteredEvents.length === 0 && <p>No events</p>}
            {filteredEvents.map((event) => (
              <CalendarEvent
                key={event.id}
                event={event}
                onUpdateTime={handleUpdateEventTime}
              />
            ))}
          </div>
        )}

        {/*  */}
        {showEventPopup && (
          <EventPopup
            defaultDate={selectedDate}
            onClose={() => setShowEventPopup(false)}
            onSave={(newEvent) => setEvents([...events, newEvent])}
          />
        )}
      </div>
    </div>
  );
}

export default Calendar;
