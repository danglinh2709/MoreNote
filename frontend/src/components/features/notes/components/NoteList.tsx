import React from "react";
import NoteItem from "./NoteItem";
import { Note } from "@/types/note";

interface NoteListProps {
  notes?: Note[];
  onDeleteNote: (id: number) => void;
  trashMode?: boolean;
  onRestoreNote?: (id: number) => void;
  onPermanentDelete?: (id: number) => void;
  activeNoteId?: number;
  onSelectNote: (note: Note) => void;
}

const NoteList: React.FC<NoteListProps> = ({ 
  notes = [], 
  onDeleteNote, 
  trashMode,
  onRestoreNote,
  onPermanentDelete,
  activeNoteId, 
  onSelectNote 
}) => {
  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center space-y-4">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-gray-200 border border-gray-50">
           <i className="fa-solid fa-note-sticky text-2xl"></i>
        </div>
        <p className="text-gray-400 text-sm">No notes found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {notes.map((note) => (
        <div 
          key={note.id} 
          className={`transition-all border-b border-gray-50 ${
            activeNoteId === note.id ? "bg-white shadow-[inset_4px_0_0_0_#00a82d]" : "hover:bg-gray-100/50"
          }`}
        >
          <div
            role="button"
            tabIndex={0}
            onClick={() => onSelectNote(note)}
            onKeyDown={(e) => { if (e.key === "Enter") onSelectNote(note); }}
            className="cursor-pointer"
          >
            <NoteItem note={note} onDeleteNote={onDeleteNote} hideFooter />
          </div>
          {trashMode && (
            <div className="flex gap-2 px-4 pb-3">
              <button
                type="button"
                className="text-[11px] font-bold text-[#00a82d] hover:underline"
                onClick={(e) => { e.stopPropagation(); onRestoreNote?.(note.id); }}
              >
                Restore
              </button>
              <button
                type="button"
                className="text-[11px] font-bold text-red-500 hover:underline"
                onClick={(e) => { e.stopPropagation(); onPermanentDelete?.(note.id); }}
              >
                Delete forever
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default NoteList;

