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
      <header className="px-10 pt-12 pb-2 border-b border-gray-100">
        <div className="flex items-center justify-between mb-8 max-w-5xl mx-auto w-full">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Tasks</h1>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-gray-50 rounded-md px-3 py-1.5 w-64 border border-transparent focus-within:border-gray-200 focus-within:bg-white transition-colors">
              <Search size={14} className="text-gray-400" />
              <input 
                value={search} 
                onChange={e => setSearch(e.target.value)} 
                placeholder="Search tasks..." 
                className="bg-transparent outline-none text-sm w-full placeholder-gray-400"
              />
            </div>
            <button className="p-1.5 hover:bg-gray-100 rounded-md text-gray-500 transition-colors">
              <SlidersHorizontal size={16} />
            </button>
            <button 
              onClick={() => setShowModal(true)}
              className="flex items-center space-x-1.5 bg-gray-900 text-white rounded-md px-3 py-1.5 text-sm font-medium hover:bg-gray-800 transition-colors"
            >
              <PlusCircle size={14} />
              <span>New Task</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center space-x-4 max-w-5xl mx-auto w-full">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2.5 text-sm font-medium transition-colors border-b-2 -mb-[1px] ${
                activeTab === tab 
                  ? "text-gray-900 border-gray-900" 
                  : "text-gray-500 border-transparent hover:text-gray-900"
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
          <div className="flex flex-col items-center justify-center py-24 space-y-3 text-center">
            <CheckCircle2 size={32} className="text-gray-300 mb-2" />
            <p className="text-base font-medium text-gray-900">No tasks found</p>
            <p className="text-sm text-gray-500">Create a new task to get started.</p>
            <button 
              onClick={() => setShowModal(true)}
              className="mt-4 px-4 py-2 bg-gray-100 text-gray-700 rounded-md font-medium text-sm hover:bg-gray-200 transition-colors"
            >
              New Task
            </button>
          </div>
        ) : (
          <div className="space-y-4 max-w-5xl mx-auto w-full pt-4">
            {/* Column Headers */}
            <div className="grid grid-cols-12 text-xs font-medium text-gray-400 pb-2 border-b border-gray-100">
              <div className="col-span-6">Task name</div>
              <div className="col-span-2">Due date</div>
              <div className="col-span-3">Note</div>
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
                <p className="text-xs font-medium text-gray-400 mb-2">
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
  <div className={`grid grid-cols-12 items-center py-2 border-b border-gray-50 group hover:bg-gray-50/50 transition-colors ${task.isCompleted ? "opacity-60" : ""}`}>
    <div className="col-span-6 flex items-center space-x-3 pr-2">
      <button onClick={() => onToggle(task.id)} className="flex-shrink-0 mt-0.5">
        {task.isCompleted
          ? <CheckCircle2 size={16} className="text-gray-400" />
          : <Circle size={16} className="text-gray-300 hover:text-gray-500" />
        }
      </button>
      <div className="flex items-center space-x-2 truncate">
        <span className={`font-medium text-sm truncate ${task.isCompleted ? "line-through text-gray-400" : "text-gray-800"}`}>
          {task.title}
        </span>
        {task.isFlagged && <Flag size={12} className="text-red-400 fill-red-400 flex-shrink-0" />}
        <span className={`text-[10px] font-semibold flex-shrink-0 ${priorityColor(task.priority)}`}>{task.priority}</span>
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
        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-200 rounded-md text-gray-400 hover:text-gray-700 transition-colors"
      >
        <Trash2 size={14} />
      </button>
    </div>
  </div>
);

export default TasksArea;
