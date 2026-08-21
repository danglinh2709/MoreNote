import React, { useState } from "react";
import {
  X,
  Calendar,
  Bell,
  UserCheck,
  Flag,
  ChevronDown,
  FileText,
  CheckCircle
} from "lucide-react";

interface TaskModalProps {
  onClose: () => void;
  onSave: (taskData: any) => void;
  notes?: any[];
  initialNoteId?: number;
}

const TaskModal: React.FC<TaskModalProps> = ({ onClose, onSave, notes = [], initialNoteId }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"Low" | "Medium" | "High">("Medium");
  const [dueDate, setDueDate] = useState<string>("");
  const [noteId, setNoteId] = useState<number | null>(initialNoteId || null);
  const [isFlagged, setIsFlagged] = useState(false);

  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const handleSubmit = () => {
    if (!title.trim()) return;
    onSave({
      title,
      description,
      priority,
      dueDate: dueDate || null,
      noteId,
      isFlagged,
    });
    onClose();
  };

  const priorityColors: Record<string, string> = {
    Low: "bg-green-100 text-green-700 border-green-200",
    Medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
    High: "bg-red-100 text-red-700 border-red-200",
  };

  return (
    <div 
      className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl w-[500px] shadow-2xl border border-gray-100 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-2">
          <div className="flex items-center space-x-3 text-gray-400 text-sm font-medium">
            <div className="flex items-center space-x-2 bg-gray-100 rounded-full px-3 py-1">
              <span className="text-[#00a82d] font-bold">✓</span>
              <span>Things to do</span>
              <ChevronDown size={12} />
            </div>
          </div>
          <button onClick={onClose} className="text-gray-300 hover:text-gray-500">
            <X size={18} />
          </button>
        </div>

        {/* Title input */}
        <div className="px-6 py-3 flex items-start space-x-3">
          <div className="mt-1 w-5 h-5 rounded-full border-2 border-gray-200 flex-shrink-0 flex items-center justify-center">
          </div>
          <input
            type="text"
            autoFocus
            value={title}
            onChange={e => setTitle(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSubmit()}
            placeholder="Enter task"
            className="flex-1 text-base font-medium text-gray-900 outline-none placeholder-gray-300"
          />
        </div>

        {/* Description */}
        <div className="px-6 pb-3">
          <div className="pl-8">
            <textarea
              rows={2}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="What is this task about?"
              className="w-full text-sm text-gray-500 outline-none resize-none placeholder-gray-300 bg-gray-50 rounded-lg px-3 py-2"
            />
          </div>
        </div>

        <div className="border-t border-gray-50" />

        {/* Fields */}
        <div className="px-6 py-4 space-y-4">
          {/* Due Date */}
          <div className="flex items-center">
            <div className="w-32 flex items-center space-x-2 text-sm text-gray-400 font-medium">
              <Calendar size={15} />
              <span>Due date</span>
            </div>
            <div className="flex items-center space-x-2 flex-wrap">
              {[{ label: "Today", val: today }, { label: "Tomorrow", val: tomorrow }].map(opt => (
                <button 
                  key={opt.label}
                  onClick={() => setDueDate(dueDate === opt.val ? "" : opt.val)}
                  className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${
                    dueDate === opt.val
                      ? "bg-[#00a82d] text-white border-[#00a82d]"
                      : "text-gray-500 border-gray-200 hover:border-gray-400"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
              <div className="relative">
                <input
                  type="date"
                  value={dueDate}
                  onChange={e => setDueDate(e.target.value)}
                  className="opacity-0 absolute inset-0 w-full cursor-pointer"
                />
                <button className="px-3 py-1 rounded-full text-xs font-bold border border-gray-200 text-gray-500 hover:border-gray-400 flex items-center space-x-1">
                  <span>✎</span>
                  <span>Custom</span>
                </button>
              </div>
            </div>
          </div>

          {/* Assigned Note */}
          <div className="flex items-center">
            <div className="w-32 flex items-center space-x-2 text-sm text-gray-400 font-medium">
              <FileText size={15} />
              <span>Assign note</span>
            </div>
            <select 
              value={noteId || ""}
              onChange={e => setNoteId(e.target.value ? Number(e.target.value) : null)}
              className="text-sm font-medium text-gray-700 outline-none bg-gray-50 border border-gray-100 rounded-lg px-3 py-1"
            >
              <option value="">— No note —</option>
              {notes.map(n => (
                <option key={n.id} value={n.id}>{n.title}</option>
              ))}
            </select>
          </div>

          {/* Priority */}
          <div className="flex items-center">
            <div className="w-32 flex items-center space-x-2 text-sm text-gray-400 font-medium">
              <span className="text-base">🎯</span>
              <span>Priority</span>
            </div>
            <div className="flex items-center space-x-2">
              {(["Low", "Medium", "High"] as const).map(p => (
                <button
                  key={p}
                  onClick={() => setPriority(p)}
                  className={`px-4 py-1 rounded-full text-xs font-bold border transition-all ${
                    priority === p 
                      ? priorityColors[p]
                      : "border-gray-200 text-gray-400 hover:border-gray-400"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Flag */}
          <div className="flex items-center">
            <div className="w-32 flex items-center space-x-2 text-sm text-gray-400 font-medium">
              <Flag size={15} />
              <span>Flag</span>
            </div>
            <button
              onClick={() => setIsFlagged(!isFlagged)}
              className={`relative w-10 h-5 rounded-full transition-all ${isFlagged ? "bg-[#00a82d]" : "bg-gray-200"}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${isFlagged ? "translate-x-5" : ""}`} />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end px-6 py-4 border-t border-gray-50 space-x-3">
          <button onClick={onClose} className="px-5 py-2 text-sm font-medium text-gray-500 hover:text-gray-700">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!title.trim()}
            className="px-6 py-2 bg-blue-600 disabled:bg-gray-200 text-white disabled:text-gray-400 rounded-full text-sm font-bold hover:bg-blue-700 transition-all"
          >
            Create task
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
