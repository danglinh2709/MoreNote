import { useState, useEffect } from "react";
import SearchBar from "../../element/Search/SearchBar.jsx";
import Sidebar from "../../element/Notebooks/Sidebar.jsx";
import NoteEditor from "../../element/Notes/NoteEditor.jsx";
import NoteList from "../../element/Notes/NoteList.jsx";
import "./Dashboard.css";

import { getNotes, addNotes } from "../../services/api.js";

import { useCallback } from "react";

function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [selectedNotebook, setSelectedNotebook] = useState("All");

  const fetchNotes = useCallback(
    async (keyword) => {
      const res = await getNotes(selectedNotebook);
      let data = res.data;
      if (keyword) {
        const k = keyword.toLowerCase();
        data = data.filter(
          (n) =>
            n.title.toLowerCase().includes(k) ||
            n.contentHtml.toLowerCase().includes(k)
        );
      }
      setNotes(data);
    },
    [selectedNotebook]
  );

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleCreateNote = async (note) => {
    await addNotes(note);
    fetchNotes();
  };

  return (
    <>
      <h1 className="welcome-text">Chào mừng bạn đến với MoreNote !! </h1>
      <div style={{ display: "flex", height: "100vh" }}>
        <Sidebar selected={selectedNotebook} onSelect={setSelectedNotebook} />
        <div style={{ flex: 1, padding: "20px" }}>
          <SearchBar onSearch={fetchNotes} />
          <NoteEditor onSave={handleCreateNote} />
          <NoteList notes={notes} />
        </div>
      </div>
    </>
  );
}

export default Dashboard;
