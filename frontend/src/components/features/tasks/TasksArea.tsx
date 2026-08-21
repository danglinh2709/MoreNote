import React, { useEffect, useState } from "react";
import { PlusCircle, Search, SlidersHorizontal, MoreVertical, CheckCircle2, Circle, Trash2, Flag, Calendar, FileText, AlertTriangle } from "lucide-react";
import TaskModal from "./TaskModal";
import { useTasks } from "@/hooks/useTasks";

interface TasksAreaProps {
  notes?: any[];
}

const priorityColor = (p: string) => {
  if (p === "High") return "text-red-500";
  if (p === "Medium") return "text-yellow-500";
  return "text-green-500";
};

const tabs = ["My tasks", "Notebooks", "Notes", "Today", "Assigned"];

const TasksArea: React.FC<TasksAreaProps> = ({ notes = [] }) => {
  const { tasks, addTask, toggleTask, deleteTask, fetchTasks } = useTasks();
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState("My tasks");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const t = window.setTimeout(() => setDebouncedSearch(search), 350);
    return () => window.clearTimeout(t);
  }, [search]);

  useEffect(() => {
    void fetchTasks({ search: debouncedSearch.trim() || undefined });
  }, [debouncedSearch, fetchTasks]);

  const filteredTasks = tasks.filter((t) => {
    if (activeTab === "Today") {
      return t.dueDate?.startsWith(new Date().toISOString().split("T")[0]);
    }
    if (activeTab === "Notes") {
      return t.noteId != null;
    }
    if (activeTab === "Notebooks") {
      return true;
    }
    if (activeTab === "Assigned") {
      return true;
    }
    return true;
  });

  const pending = filteredTasks.filter(t => !t.isCompleted);
  const completed = filteredTasks.filter(t => t.isCompleted);

  return (
    <div className="flex-1 flex flex-col bg-white h-full overflow-hidden font-sans">
      {/* Header */}
      <header className="px-8 pt-8 pb-4 border-b border-gray-50">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-gray-50 border border-gray-100 rounded-full px-4 py-2 w-56">
              <Search size={14} className="text-gray-400" />
              <input 
                value={search} 
                onChange={e => setSearch(e.target.value)} 
                placeholder="Find tasks..." 
                className="bg-transparent outline-none text-sm w-full"
              />
            </div>
            <button className="p-2 hover:bg-gray-50 rounded-full text-gray-400">
              <SlidersHorizontal size={18} />
            </button>
            <button 
              onClick={() => setShowModal(true)}
              className="flex items-center space-x-2 bg-white border border-gray-200 text-gray-700 rounded-full px-4 py-2 text-sm font-bold hover:shadow-md hover:border-[#00a82d] hover:text-[#00a82d] transition-all"
            >
              <PlusCircle size={16} className="text-[#00a82d]" />
              <span>New Task</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center space-x-0 border-b border-gray-100">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 text-sm font-bold transition-all border-b-2 -mb-px ${
                activeTab === tab 
                  ? "text-[#00a82d] border-[#00a82d]" 
                  : "text-gray-400 border-transparent hover:text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto px-8 py-4 custom-scrollbar">
        {filteredTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-28 space-y-4 text-center">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
              <CheckCircle2 size={44} className="text-gray-200" />
            </div>
            <p className="text-xl font-bold text-gray-900">Manage and organize tasks all in one place</p>
            <p className="text-gray-400 max-w-sm">Easily sort by due date, note, or assigned status using this view and more.</p>
            <button 
              onClick={() => setShowModal(true)}
              className="mt-4 px-6 py-2.5 bg-[#00a82d] text-white rounded-full font-bold text-sm hover:bg-[#008f26] shadow-lg"
            >
              + New Task
            </button>
          </div>
        ) : (
          <div className="space-y-6 max-w-4xl mx-auto">
            {/* Column Headers */}
            <div className="grid grid-cols-12 text-[10px] font-bold uppercase tracking-widest text-gray-300 pb-2 border-b border-gray-50">
              <div className="col-span-6">Title</div>
              <div className="col-span-2">Due date</div>
              <div className="col-span-3">Assigned note</div>
              <div className="col-span-1"></div>
            </div>

            {/* Pending Tasks */}
            {pending.map(task => (
              <TaskRow 
                key={task.id} 
                task={task} 
                onToggle={toggleTask} 
                onDelete={deleteTask} 
              />
            ))}

            {/* Completed Section */}
            {completed.length > 0 && (
              <div className="mt-8">
                <p className="text-xs font-bold uppercase text-gray-300 tracking-widest mb-3">
                  Completed ({completed.length})
                </p>
                {completed.map(task => (
                  <TaskRow 
                    key={task.id} 
                    task={task} 
                    onToggle={toggleTask} 
                    onDelete={deleteTask} 
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {showModal && (
        <TaskModal 
          onClose={() => setShowModal(false)} 
          onSave={addTask}
          notes={notes}
        />
      )}
    </div>
  );
};

const TaskRow = ({ task, onToggle, onDelete }: any) => (
  <div className={`grid grid-cols-12 items-center py-3 border-b border-gray-50 group hover:bg-gray-50/50 rounded-lg px-2 transition-all ${task.isCompleted ? "opacity-50" : ""}`}>
    <div className="col-span-6 flex items-center space-x-3">
      <button onClick={() => onToggle(task.id)} className="flex-shrink-0">
        {task.isCompleted
          ? <CheckCircle2 size={20} className="text-[#00a82d]" />
          : <Circle size={20} className="text-gray-200 hover:text-[#00a82d]" />
        }
      </button>
      <div className="flex items-center space-x-2">
        <span className={`font-medium text-sm ${task.isCompleted ? "line-through text-gray-400" : "text-gray-900"}`}>
          {task.title}
        </span>
        {task.isFlagged && <Flag size={12} className="text-red-400 fill-red-400" />}
        <span className={`text-[10px] font-bold ${priorityColor(task.priority)}`}>● {task.priority}</span>
      </div>
    </div>
    <div className="col-span-2 text-sm text-gray-400 flex items-center space-x-1">
      {task.dueDate ? (
        <>
          <Calendar size={13} />
          <span>{new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
        </>
      ) : (
        <span className="text-gray-200">—</span>
      )}
    </div>
    <div className="col-span-3 text-sm text-gray-400 flex items-center space-x-1">
      {task.noteTitle ? (
        <>
          <FileText size={13} />
          <span className="truncate">{task.noteTitle}</span>
        </>
      ) : (
        <span className="text-gray-200">—</span>
      )}
    </div>
    <div className="col-span-1 flex justify-end">
      <button 
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-500 text-gray-300 transition-all"
      >
        <Trash2 size={14} />
      </button>
    </div>
  </div>
);

export default TasksArea;
