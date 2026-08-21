import React, { useState } from "react";
import { Search, FileText, Filter, SlidersHorizontal, User } from "lucide-react";

interface SharedNote {
  id: string;
  title: string;
  sharedBy: string;
  date: string;
  permission: "Can edit" | "Can view";
}

const mockSharedNotes: SharedNote[] = [
  { id: "1", title: "Project Alpha Requirements", sharedBy: "Alice Nguyen", date: "2026-08-20", permission: "Can edit" },
  { id: "2", title: "Q3 Marketing Strategy", sharedBy: "Bob Smith", date: "2026-08-19", permission: "Can view" },
  { id: "3", title: "Team Retreat Ideas", sharedBy: "Charlie Davis", date: "2026-08-15", permission: "Can edit" },
  { id: "4", title: "Weekly Sync Notes", sharedBy: "Alice Nguyen", date: "2026-08-10", permission: "Can view" },
];

const SharedView: React.FC = () => {
  const [search, setSearch] = useState("");

  const filteredNotes = mockSharedNotes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col bg-white h-full overflow-hidden font-sans border-t border-gray-100">
      <header className="px-10 pt-12 pb-2 border-b border-gray-100">
        <div className="flex items-center justify-between mb-8 max-w-5xl mx-auto w-full">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Shared with me</h1>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-gray-50 rounded-md px-3 py-1.5 w-64 border border-transparent focus-within:border-gray-200 focus-within:bg-white transition-colors">
              <Search size={14} className="text-gray-400" />
              <input 
                value={search} 
                onChange={(e) => setSearch(e.target.value)} 
                placeholder="Search shared notes..." 
                className="bg-transparent outline-none text-sm w-full placeholder-gray-400"
              />
            </div>
            <button className="p-1.5 hover:bg-gray-100 rounded-md text-gray-500 transition-colors">
              <Filter size={16} />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded-md text-gray-500 transition-colors">
              <SlidersHorizontal size={16} />
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-10 py-6 custom-scrollbar">
        <div className="max-w-5xl mx-auto w-full space-y-4">
          <div className="grid grid-cols-12 text-xs font-medium text-gray-400 pb-2 border-b border-gray-100">
            <div className="col-span-6">Name</div>
            <div className="col-span-3">Shared by</div>
            <div className="col-span-2">Date shared</div>
            <div className="col-span-1 text-right">Access</div>
          </div>

          {filteredNotes.length === 0 ? (
             <div className="flex flex-col items-center justify-center py-24 text-center">
               <User size={32} className="text-gray-300 mb-2" />
               <p className="text-base font-medium text-gray-900">No shared notes found</p>
               <p className="text-sm text-gray-500">When someone shares a note with you, it will appear here.</p>
             </div>
          ) : (
            <div className="space-y-1">
              {filteredNotes.map((note) => (
                <div key={note.id} className="grid grid-cols-12 items-center py-2.5 border-b border-gray-50 group hover:bg-gray-50 transition-colors cursor-pointer rounded-lg px-2 -mx-2">
                  <div className="col-span-6 flex items-center space-x-3">
                    <FileText size={16} className="text-gray-400" />
                    <span className="font-medium text-sm text-gray-900 truncate">{note.title}</span>
                  </div>
                  <div className="col-span-3 flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-600">
                      {note.sharedBy.charAt(0)}
                    </div>
                    <span className="text-sm text-gray-600 truncate">{note.sharedBy}</span>
                  </div>
                  <div className="col-span-2 text-sm text-gray-500">
                    {new Date(note.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </div>
                  <div className="col-span-1 text-right text-xs font-medium text-gray-500">
                    {note.permission}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SharedView;
