import { useState } from "react";
import "./Task.css";

function TaskList() {
  const notes = [
    { id: 1, title: "Project Plan" },
    { id: 2, title: "Meeting Notes" },
    { id: 3, title: "Shopping List" },
  ];

  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [newTask, setNewTask] = useState("");
  const [selectedNote, setSelectedNote] = useState("");

  // Thêm task mới
  const addTask = () => {
    if (!newTask.trim()) return;
    const task = {
      id: Date.now(),
      title: newTask,
      dueDate: null,
      completed: false,
      assignedNote: selectedNote,
      assignedTo: null,
    };
    setTasks([task, ...tasks]);
    setNewTask("");
    setSelectedNote("");
  };

  // Toggle hoàn thành
  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  // Xóa task
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // Lọc task theo filter
  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    if (filter === "notebooks") return t.assignedNote !== "";
    if (filter === "notes") return t.assignedNote;
    if (filter === "today") return false;
    if (filter === "assigned") return t.assignedTo !== null;
    return true;
  });

  const handleFilterClick = (value) => {
    setFilter(value);
  };

  return (
    <div className="task-container">
      <h2>Tasks</h2>

      {/* Thêm Task */}
      <div className="task-controls">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="New task..."
        />
        <select
          value={selectedNote}
          onChange={(e) => setSelectedNote(e.target.value)}
        >
          <option value="">Select note...</option>
          {notes.map((note) => (
            <option key={note.id} value={note.title}>
              {note.title}
            </option>
          ))}
        </select>
        <button onClick={addTask}>+ Add Task</button>
      </div>

      {/* Bộ lọc */}
      <div className="task-filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => handleFilterClick("all")}
        >
          My tasks
        </button>

        <button
          className={filter === "notebooks" ? "active" : ""}
          onClick={() => handleFilterClick("notebooks")}
        >
          Notebooks
        </button>

        <button
          className={filter === "notes" ? "active" : ""}
          onClick={() => handleFilterClick("notes")}
        >
          Notes
        </button>

        <button
          className={filter === "today" ? "active" : ""}
          onClick={() => handleFilterClick("today")}
        >
          Today
        </button>

        <button
          className={filter === "assigned" ? "active" : ""}
          onClick={() => handleFilterClick("assigned")}
        >
          Assigned
        </button>
      </div>

      {/* Bảng Task */}
      <table className="task-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Due date</th>
            <th>Assigned note</th>
            <th>Assigned to</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredTasks.length === 0 ? (
            <tr>
              <td colSpan="5" className="empty">
                No tasks yet
              </td>
            </tr>
          ) : (
            filteredTasks.map((t) => (
              <tr key={t.id}>
                <td
                  style={{
                    textDecoration: t.completed ? "line-through" : "none",
                  }}
                >
                  {t.title}
                </td>
                <td>{t.dueDate || "-"}</td>
                <td>{t.assignedNote || "-"}</td>
                <td>{t.assignedTo || "-"}</td>
                <td>
                  <button className="done-btn" onClick={() => toggleTask(t.id)}>
                    {t.completed ? "Undo" : "Done"}
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(t.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TaskList;
