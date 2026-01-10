import React, { useState } from "react";
import "./Calendar.css";

function EventPopup({ onClose, onSave, defaultDate }) {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("09:00");
  const [date, setDate] = useState(defaultDate.toISOString().slice(0, 10));
  const [color, setColor] = useState("#4a90e2");
  const [repeat, setRepeat] = useState("none");
  const [closing, setClosing] = useState(false); // trạng thái hiệu ứng đóng

  const handleSave = () => {
    onSave({ id: Date.now(), title, time, date, color, repeat });
    handleClose();
  };

  // Hàm đóng có hiệu ứng
  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      onClose();
    }, 300); // match với thời gian CSS transition
  };

  // Ngăn chặn click bên trong popup bị đóng
  const stopPropagation = (e) => e.stopPropagation();

  return (
    <div className="popup-overlay" onClick={handleClose}>
      <div
        className={`popup ${closing ? "closing" : ""}`}
        onClick={stopPropagation}
      >
        <h3>New Event</h3>
        <input
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <select value={repeat} onChange={(e) => setRepeat(e.target.value)}>
          <option value="none">No Repeat</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
        <div className="popup-buttons">
          <button onClick={handleSave}>Save</button>
          <button onClick={handleClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default EventPopup;
