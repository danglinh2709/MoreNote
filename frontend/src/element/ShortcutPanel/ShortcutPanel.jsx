import React, { useState } from "react";
import "./ShortcutPanel.css";

function ShortcutPanel({ items }) {
  const [selectedNote, setSelectedNote] = useState(null);

  return (
    <div className="shortcut-wrapper">
      {/* Panel trái giữ nguyên */}
      <div className="shortcut-left">
        <p className="title">Add your first shortcut</p>
        <p className="description">
          Keep your favorite notes and important tasks here for quicker access.
        </p>

        <p className="recent">Recent note</p>
        <div className="notes-list">
          {items.map((note, index) => (
            <div
              key={index}
              className={`note-item ${selectedNote === note ? "active" : ""}`}
              onClick={() => setSelectedNote(note)}
            >
              {note}
            </div>
          ))}
        </div>
      </div>

      {/* Panel chi tiết (chỉ hiển thị khi click) */}
      {/* {selectedNote && (
        <div className="shortcut-detail">
          <h3>{selectedNote}</h3>
          <p>
            This is the detailed content of <b>{selectedNote}</b>. You can edit,
            add notes, or format it like Evernote.
          </p>
        </div>
      )} */}
    </div>
  );
}

export default ShortcutPanel;
