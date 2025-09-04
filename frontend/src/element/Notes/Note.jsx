import { useState } from "react";
import NoteEditor from "./NoteEditor";
import NoteList from "./NoteList";

function App() {
  const [notes, setNotes] = useState([]);

  const handleSaveNote = (note) => {
    const newNote = {
      ...note,
      id: Date.now(), // id duy nhất
    };
    setNotes([newNote, ...notes]); // thêm note mới lên đầu danh sách
  };

  const handleDeleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", padding: "20px" }}>
      <h2>Notes App</h2>
      <NoteEditor onSave={handleSaveNote} />
      <NoteList notes={notes} onDeleteNote={handleDeleteNote} />
    </div>
  );
}

export default App;
