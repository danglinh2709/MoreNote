import React from "react";
import "./TodoItem.css";

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="todo-row">
      <span
        onClick={onToggle}
        className={`todo-text ${todo.isCompleted ? "completed" : ""}`}
      >
        {todo.title || "Untitled"}
      </span>
      <button className="delete-btn" onClick={onDelete}>
        Delete
      </button>
    </div>
  );
}

export default TodoItem;
