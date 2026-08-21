import React from "react";
import { Todo } from "@/types/note";

interface TodoItemProps {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
  onChange?: (val: string) => void;
  isEditing?: boolean;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onChange, isEditing }) => {
  return (
    <div className="group flex items-center space-x-4 p-4 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-blue-100">
      <button 
        onClick={onToggle}
        className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
          todo.isCompleted 
            ? "bg-blue-600 border-blue-600 text-white" 
            : "border-gray-200 bg-white"
        }`}
      >
        {todo.isCompleted && <i className="fa-solid fa-check text-xs"></i>}
      </button>

      {isEditing ? (
        <input 
          type="text"
          className={`flex-1 bg-transparent border-none outline-none font-medium placeholder:text-gray-300 ${
            todo.isCompleted ? "text-gray-400 line-through" : "text-gray-700"
          }`}
          placeholder="Task description..."
          value={todo.title}
          onChange={(e) => onChange?.(e.target.value)}
        />
      ) : (
        <span
          className={`flex-1 font-medium select-none ${
            todo.isCompleted ? "text-gray-400 line-through" : "text-gray-700"
          }`}
        >
          {todo.title || "Untitled Task"}
        </span>
      )}

      <button 
        className="opacity-0 group-hover:opacity-100 w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 text-gray-300 hover:text-red-500 transition-all"
        onClick={onDelete}
      >
        <i className="fa-solid fa-trash-can text-sm"></i>
      </button>
    </div>
  );
};

export default TodoItem;
