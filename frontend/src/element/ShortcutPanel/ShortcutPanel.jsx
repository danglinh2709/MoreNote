import React, { useState } from "react";
import "./ShortcutPanel.css";

function NoteEditor({ note }) {
  return (
    <div className="note-editor">
      <input
        type="text"
        className="note-title"
        placeholder="Untitled"
        defaultValue={note.title}
      />
      <textarea
        className="note-content"
        placeholder="Start writing..."
        defaultValue={note.content}
      />
    </div>
  );
}

function ShortcutPanel() {
  const [selectedNote, setSelectedNote] = useState(null);
  const [showEditor, setShowEditor] = useState(false);

  const handleCreateNew = () => {
    setSelectedNote({ id: Date.now(), title: "", content: "" });
    setShowEditor(true);
  };

  const handleClose = () => {
    setShowEditor(false);
    setTimeout(() => setSelectedNote(null), 300);
  };

  return (
    <>
      {/* Luôn hiển thị cột sidebar trái */}
      <div className="shortcut-left">
        <p className="title">Add your first shortcut</p>
        <p className="description">
          Click the ... icon on a note, notebook, stack or tag to add it here.
        </p>
        <p className="title recent">Recent notes</p>
        <button className="create-btn" onClick={handleCreateNew}>
          + Tạo mới
        </button>
      </div>

      {/* Khi tạo mới, hiển thị overlay và cột NoteEditor nối liền */}
      {selectedNote && (
        <div
          className={`overlay ${showEditor ? "show" : ""}`}
          onClick={handleClose}
        >
          <div
            className={`shortcut-wrapper ${showEditor ? "show" : ""}`}
            onClick={(e) => e.stopPropagation()} // tránh click wrapper bị đóng
          >
            {/* cột phải NoteEditor */}
            <div className={`shortcut-right ${showEditor ? "show" : ""}`}>
              <NoteEditor note={selectedNote} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ShortcutPanel;
