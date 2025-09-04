import { useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import FileUpload from "../FileUpload/FileUpload";
import TodoItem from "../Todo/TodoItem";
import "./NoteEditor.css";

function NoteEditor({ onSave }) {
  const [title, setTitle] = useState("");
  const [contentHtml, setContentHtml] = useState("");
  const [todos, setTodos] = useState([{ title: "", isCompleted: false }]);
  const [files, setFiles] = useState([]);

  const handleAddTodo = () =>
    setTodos([...todos, { title: "", isCompleted: false }]);

  const handleToggleTodo = (index) => {
    const newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
  };

  const handleDeleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  const handleSave = () => {
    const fileUrls = files.map((f) => f.name); // tạm thời
    onSave({ title, contentHtml, todos, FileUrls: fileUrls });
    setTitle("");
    setContentHtml("");
    setTodos([{ title: "", isCompleted: false }]);
    setFiles([]);
  };

  return (
    <div className="note-editor">
      <input
        className="note-title"
        placeholder="Note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <ReactQuill
        value={contentHtml}
        onChange={setContentHtml}
        modules={{
          toolbar: [
            ["bold", "italic", "underline"],
            [{ list: "bullet" }, { list: "ordered" }],
            ["link", "image", "code-block"],
          ],
        }}
        className="note-editor-quill"
      />
      <h4 className="todo-header">Danh sách</h4>
      {todos.map((t, i) => (
        <TodoItem
          key={i}
          todo={t}
          onToggle={() => handleToggleTodo(i)}
          onDelete={() => handleDeleteTodo(i)}
        />
      ))}
      <div className="allbtn">
        <button className="btn" onClick={handleAddTodo}>
          Add Task
        </button>
        <FileUpload onFilesSelected={setFiles} />
        <button className="btn save-btn" onClick={handleSave}>
          Save Note
        </button>
      </div>
    </div>
  );
}

export default NoteEditor;
