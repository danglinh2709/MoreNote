import React, { useState } from "react";

interface MiniNote {
  id: number;
  title: string;
  content: string;
}

const MiniNoteEditor: React.FC<{ note: MiniNote }> = ({ note }) => {
  return (
    <div className="space-y-6">
      <input
        type="text"
        className="w-full text-2xl font-bold bg-transparent border-none outline-none text-gray-800 placeholder:text-gray-300"
        placeholder="Untitled"
        defaultValue={note.title}
      />
      <textarea
        className="w-full h-[300px] bg-transparent border-none outline-none text-gray-600 leading-relaxed resize-none placeholder:text-gray-300"
        placeholder="Start writing..."
        defaultValue={note.content}
      />
    </div>
  );
};

interface ShortcutPanelProps {
  items?: string[];
}

const ShortcutPanel: React.FC<ShortcutPanelProps> = ({ items = [] }) => {
  const [selectedNote, setSelectedNote] = useState<MiniNote | null>(null);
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
    <div className="font-sans">
      <div className="p-6 space-y-6 bg-white/5 backdrop-blur-sm border-y border-white/5">
        <div className="space-y-1">
          <p className="text-xs font-black text-blue-400 uppercase tracking-widest italic">Add your first shortcut</p>
          <p className="text-[10px] text-gray-500 leading-relaxed font-medium">
            Click the ... icon on a note, notebook, stack or tag to add it here.
          </p>
        </div>

        {items.length > 0 && (
          <div className="space-y-2">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Recents</p>
            <ul className="space-y-1">
              {items.map((item, i) => (
                <li key={i} className="text-xs font-bold text-gray-300 px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer flex items-center space-x-2">
                  <i className="fa-solid fa-note-sticky text-[10px] text-blue-500"></i>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <button 
          className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95 shadow-lg shadow-blue-900/20"
          onClick={handleCreateNew}
        >
          + Create New
        </button>
      </div>

      {selectedNote && (
        <div 
          className={`fixed inset-0 z-[60] flex items-end md:items-center justify-center p-4 transition-all duration-300 ${showEditor ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          onClick={handleClose}
        >
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-md"></div>
          
          <div 
            className={`relative bg-white w-full max-w-2xl h-[500px] rounded-[2.5rem] shadow-3xl overflow-hidden transform transition-all duration-500 ${showEditor ? "translate-y-0 scale-100" : "translate-y-20 scale-95"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-10">
              <div className="flex justify-between items-center mb-10">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Drafting Shortcut</span>
                <button 
                  onClick={handleClose}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  <i className="fa-solid fa-xmark text-gray-400"></i>
                </button>
              </div>
              <MiniNoteEditor note={selectedNote} />
            </div>
            
            <div className="absolute bottom-0 inset-x-0 p-10 bg-gradient-to-t from-white via-white to-transparent flex justify-end">
               <button 
                onClick={handleClose}
                className="bg-gray-900 hover:bg-black text-white px-10 py-4 rounded-full font-bold shadow-xl transition-all"
               >
                 Done
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShortcutPanel;
