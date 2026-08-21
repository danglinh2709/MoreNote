import React from "react";
import { Trash2, Folder, Tag } from "lucide-react";

interface NoteItemProps {
  note: any;
  onDeleteNote: (id: number) => void;
  hideFooter?: boolean;
}

const NoteItem: React.FC<NoteItemProps> = ({ note, onDeleteNote, hideFooter }) => {
  if (hideFooter) {
    return (
      <div className="p-4 space-y-1">
        <h3 className={`font-bold line-clamp-1 text-sm ${note.title ? "text-gray-900" : "text-gray-300 italic"}`}>
          {note.title || "Untitled"}
        </h3>
        <p className="text-gray-400 text-[11px] line-clamp-2 leading-relaxed">
          {note.contentText || "No additional text..."}
        </p>
        <span className="text-[9px] text-gray-300 font-bold block pt-1">
          {new Date(note.updatedAt || note.createdAt).toLocaleDateString()}
        </span>
      </div>
    );
  }

  return (
    <li className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all group relative border-l-4 border-l-transparent hover:border-l-blue-500 flex flex-col h-full">

      <div className="flex-1 space-y-3">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-gray-900 line-clamp-1">{note.title}</h3>
          <button 
            onClick={() => onDeleteNote(note.id)}
            className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-1"
          >
            <Trash2 size={16} />
          </button>
        </div>
        
        <p className="text-gray-500 text-sm line-clamp-3">
          {note.contentText || "No additional text..."}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-4 mt-4 border-t border-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
        {note.notebookName && (
          <div className="flex items-center bg-gray-50 px-2 py-1 rounded">
            <Folder size={10} className="mr-1" />
            {note.notebookName}
          </div>
        )}
        
        {note.tags && note.tags.length > 0 && (
          <div className="flex items-center space-x-1">
            <Tag size={10} className="mr-1" />
            {note.tags.map((tag: any) => tag.name).slice(0, 2).join(", ")}
            {note.tags.length > 2 && "..."}
          </div>
        )}
        
        <div className="flex-1 text-right">
          {new Date(note.updatedAt || note.createdAt).toLocaleDateString()}
        </div>
      </div>
    </li>
  );
};

export default NoteItem;
