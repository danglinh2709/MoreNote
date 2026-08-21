import React, { useState, useRef, useEffect } from "react";
import { 
  LayoutGrid, 
  SortDesc, 
  Filter as FilterIcon, 
  FilePlus, 
  Check, 
  ChevronRight,
  Clock,
  Tag as TagIcon,
  Calendar,
  MoreHorizontal,
  Share2
} from "lucide-react";
import NoteList from "./NoteList";
import { Note } from "@/types/note";

interface NoteListPaneProps {
  title: string;
  notes: Note[];
  onDeleteNote: (id: number) => void;
  trashMode?: boolean;
  onRestoreNote?: (id: number) => void;
  onPermanentDelete?: (id: number) => void;
  activeNoteId?: number;
  onSelectNote: (note: Note) => void;
  onCreateNote: () => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
}

const NoteListPane: React.FC<NoteListPaneProps> = ({ 
  title, 
  notes, 
  onDeleteNote, 
  trashMode,
  onRestoreNote,
  onPermanentDelete,
  activeNoteId, 
  onSelectNote,
  onCreateNote,
  sortBy,
  onSortChange
}) => {
  const [showSort, setShowSort] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [previewOptions, setPreviewOptions] = useState({
    images: true,
    body: true,
    tags: true,
    reminders: false
  });
  
  const sortRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) setShowSort(false);
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) setShowFilter(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <aside className="w-[350px] border-r border-gray-100 flex flex-col shrink-0 bg-white">
      {/* List Header */}
      <div className="p-4 border-b border-gray-50 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 flex items-center">
            {title}
            <span className="ml-2 text-xs font-normal text-gray-400">{notes.length}</span>
          </h2>
          <button className="text-[11px] font-bold text-blue-600 hover:underline">Share</button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            {!trashMode && (
            <button 
              onClick={onCreateNote}
              className="p-1.5 hover:bg-gray-100 rounded text-gray-900"
              title="New Note"
            >
              <FilePlus size={18} />
            </button>
            )}
            
            <div className="relative" ref={sortRef}>
              <button 
                onClick={() => setShowSort(!showSort)}
                className="p-1.5 hover:bg-gray-100 rounded text-gray-900"
                title="Sort and display options"
              >
                <SortDesc size={18} />
              </button>
              
              {showSort && (
                <div className="absolute left-0 top-10 w-64 bg-white border border-gray-100 rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.15)] z-[60] py-2 font-sans overflow-hidden text-gray-900">
                  <p className="px-4 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Sort by</p>
                  <SortItem label="Title" active={sortBy === "title"} onClick={() => onSortChange("title")} />
                  <SortItem label="Date updated" active={sortBy === "updated"} onClick={() => onSortChange("updated")} />
                  <SortItem label="Date created" active={sortBy === "created"} onClick={() => onSortChange("created")} />
                  
                  <div className="border-t border-gray-50 my-1" />
                  <p className="px-4 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">View as</p>
                  <div className="px-4 py-2 text-sm text-gray-700 flex items-center justify-between hover:bg-gray-50 cursor-pointer">
                    <div className="flex items-center space-x-2">
                       <LayoutGrid size={14} className="text-gray-400" />
                       <span>Snippets</span>
                    </div>
                    <ChevronRight size={14} className="text-gray-300" />
                  </div>
                  
                  <div className="border-t border-gray-50 my-1" />
                  <p className="px-4 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Show in preview</p>
                  <CheckboxItem label="Images" checked={previewOptions.images} onClick={() => setPreviewOptions(p => ({...p, images: !p.images}))} />
                  <CheckboxItem label="Body text" checked={previewOptions.body} onClick={() => setPreviewOptions(p => ({...p, body: !p.body}))} />
                  <CheckboxItem label="Tags" checked={previewOptions.tags} onClick={() => setPreviewOptions(p => ({...p, tags: !p.tags}))} />
                  <CheckboxItem label="Reminders" checked={previewOptions.reminders} onClick={() => setPreviewOptions(p => ({...p, reminders: !p.reminders}))} />
                  
                  <div className="border-t border-gray-50 my-1 font-medium" />
                  <CheckboxItem label="Show in groups" checked={false} onClick={() => {}} />
                </div>
              )}
            </div>

            <div className="relative" ref={filterRef}>
              <button 
                onClick={() => setShowFilter(!showFilter)}
                className="p-1.5 hover:bg-gray-100 rounded text-gray-900"
                title="Filter by status and attributes"
              >
                <FilterIcon size={18} />
              </button>
              
              {showFilter && (
                <div className="absolute right-0 top-10 w-48 bg-white border border-gray-100 rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.15)] z-[60] py-2 font-sans">
                   <FilterItem label="Tags" icon={<TagIcon size={14} />} />
                   <FilterItem label="Created" icon={<Calendar size={14} />} />
                   <FilterItem label="Updated" icon={<Clock size={14} />} />
                </div>
              )}
            </div>

            <button 
              className="p-1.5 hover:bg-gray-100 rounded text-gray-900"
              title="More"
            >
              <MoreHorizontal size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* List Body */}
      <div className="flex-1 overflow-y-auto bg-[#fafafa] custom-scrollbar">
        <NoteList 
          notes={notes} 
          onDeleteNote={onDeleteNote} 
          trashMode={trashMode}
          onRestoreNote={onRestoreNote}
          onPermanentDelete={onPermanentDelete}
          activeNoteId={activeNoteId}
          onSelectNote={onSelectNote}
        />
      </div>
    </aside>
  );
};

const SortItem = ({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between hover:bg-gray-50 ${active ? "text-[#00a82d] font-bold" : "text-gray-700"}`}
  >
    <span>{label}</span>
    {active && <Check size={14} />}
  </button>
);

const CheckboxItem = ({ label, checked, onClick }: { label: string; checked: boolean; onClick: () => void }) => (
  <div 
    onClick={onClick}
    className="w-full flex items-center justify-between px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer"
  >
    <span>{label}</span>
    <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${checked ? "bg-[#00a82d] border-[#00a82d]" : "border-gray-200"}`}>
      {checked && <Check size={10} className="text-white" />}
    </div>
  </div>
);

const FilterItem = ({ label, icon }: { label: string; icon: React.ReactNode }) => (
  <div className="w-full text-left px-4 py-2 text-sm text-gray-700 flex items-center justify-between hover:bg-gray-50 cursor-pointer group">
    <div className="flex items-center space-x-2">
      <span className="text-gray-400">{icon}</span>
      <span>{label}</span>
    </div>
    <ChevronRight size={14} className="text-gray-300 group-hover:text-gray-500" />
  </div>
);

export default NoteListPane;
