import React, { useState, useEffect, useRef } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { 
  Save, 
  Folder, 
  Tag as TagIcon, 
  MoreHorizontal, 
  Maximize2, 
  ChevronLeft, 
  ChevronRight,
  Share2,
  Trash2,
  ChevronDown,
  Sparkles,
  PlusCircle,
  Hash,
  Clock,
  Star,
  Bell,
  Link,
  Copy,
  FolderInput,
  Files,
  ArrowUpRight,
  Info,
  Printer,
  ChevronUp,
  LayoutTemplate,
  LayoutGrid,
  Search
} from "lucide-react";
import { Notebook, Tag, Note } from "@/types/note";

type SaveStatus = "idle" | "saving" | "saved" | "error";

interface NoteEditorProps {
  note: Note;
  onSave: (noteData: Record<string, unknown> & { id?: number }) => Promise<void>;
  notebooks: Notebook[];
  tags: Tag[];
  isShortcut?: boolean;
  onToggleShortcut?: () => void;
  onDeleteNote?: (id: number) => void;
  onRestoreNote?: () => void;
  onDuplicateNote?: (note: Note) => void;
}

const NoteEditor: React.FC<NoteEditorProps> = ({ 
  note, 
  onSave, 
  notebooks, 
  tags,
  isShortcut,
  onToggleShortcut,
  onDeleteNote,
  onRestoreNote,
  onDuplicateNote
}) => {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.contentHtml);
  const [selectedNotebook, setSelectedNotebook] = useState<number | null>(note.notebookId || null);
  const [selectedTags, setSelectedTags] = useState<number[]>(note.tags?.map(t => t.id) || []);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const versionRef = useRef(note.contentVersion);
  const skipNextAutoSave = useRef(true);
  const onSaveRef = useRef(onSave);

  useEffect(() => {
    onSaveRef.current = onSave;
  }, [onSave]);

  useEffect(() => {
    versionRef.current = note.contentVersion;
  }, [note.contentVersion, note.id]);

  useEffect(() => {
    skipNextAutoSave.current = true;
    setTitle(note.title);
    setContent(note.contentHtml);
    setSelectedNotebook(note.notebookId || null);
    setSelectedTags(note.tags?.map(t => t.id) || []);
  }, [note]);

  const buildPayload = () => {
    const contentText = content.replace(/<[^>]*>/g, "");
    return {
      id: note.id,
      title,
      contentHtml: content,
      contentText,
      notebookId: selectedNotebook,
      tagIds: selectedTags,
      expectedContentVersion: versionRef.current,
    };
  };

  const handleSave = async () => {
    if (note.isInTrash) return;
    setSaveStatus("saving");
    try {
      await onSaveRef.current(buildPayload());
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 2000);
    } catch {
      setSaveStatus("error");
    }
  };

  useEffect(() => {
    if (note.isInTrash) return;
    if (skipNextAutoSave.current) {
      skipNextAutoSave.current = false;
      return;
    }
    const t = window.setTimeout(() => {
      void (async () => {
        setSaveStatus("saving");
        try {
          await onSaveRef.current(buildPayload());
          setSaveStatus("saved");
          window.setTimeout(() => setSaveStatus("idle"), 2000);
        } catch {
          setSaveStatus("error");
        }
      })();
    }, 1200);
    return () => window.clearTimeout(t);
  }, [title, content, selectedNotebook, selectedTags, note.isInTrash, note.id]);

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, false] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      ['link', 'image', 'code-block'],
      ['clean']
    ],
  };

  const saveLabel =
    saveStatus === "saving" ? "Saving…" : saveStatus === "saved" ? "Saved" : saveStatus === "error" ? "Save failed" : "";

  return (
    <div className="flex-1 flex flex-col h-full bg-white relative font-sans">
      {note.isInTrash && (
        <div className="shrink-0 px-6 py-3 bg-amber-50 border-b border-amber-100 text-sm text-amber-900 flex items-center justify-between gap-4">
          <span>This note is in Trash. Restore to edit.</span>
          {onRestoreNote && (
            <button
              type="button"
              onClick={onRestoreNote}
              className="px-3 py-1.5 rounded-md bg-[#00a82d] text-white text-xs font-bold hover:bg-[#008f26]"
            >
              Restore
            </button>
          )}
        </div>
      )}
      {/* Editor Header */}
      <header className="flex items-center justify-between px-6 py-2 border-b border-transparent bg-white z-20">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1 text-gray-400">
             <button className="p-1 hover:bg-gray-100 rounded transition-colors"><ChevronLeft size={16} /></button>
             <button className="p-1 hover:bg-gray-100 rounded transition-colors rotate-180"><ChevronLeft size={16} /></button>
             <button className="p-1 hover:bg-gray-100 rounded transition-colors"><Maximize2 size={16} className="rotate-45" /></button>
          </div>
          <div className="flex items-center space-x-1 text-[11px] font-medium text-gray-500">
             <span className="hover:text-gray-900 cursor-pointer">
               {notebooks.find(nb => nb.id === selectedNotebook)?.name || "First Notebook"}
             </span>
             <ChevronRight size={10} />
             <span className="text-gray-900 font-bold truncate max-w-[200px]">{title || "Untitled"}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button className="flex items-center space-x-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-md text-[11px] font-bold hover:bg-blue-700 transition-colors shadow-sm">
            <span>Share</span>
            <ChevronDown size={12} />
          </button>
          
          <div className="flex items-center space-x-0.5 bg-gray-50 rounded-md p-0.5 border border-gray-100">
            <button 
              onClick={onToggleShortcut}
              className={`p-1.5 rounded transition-colors ${
                isShortcut ? "text-yellow-500 fill-yellow-500" : "text-gray-400 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              <Star size={16} />
            </button>
            
            <div className="relative">
              <button 
                onClick={() => setShowMoreMenu(!showMoreMenu)}
                className={`p-1.5 rounded transition-colors ${showMoreMenu ? "bg-gray-200 text-gray-900" : "text-gray-400 hover:text-gray-900 hover:bg-gray-100"}`}
              >
                <MoreHorizontal size={16} />
              </button>

              {showMoreMenu && (
                <div className="absolute right-0 top-9 w-60 bg-white border border-gray-100 rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.15)] z-[100] py-2 text-gray-700">
                   <div className="space-y-0.5">
                     <MoreMenuItem icon={<ArrowUpRight size={14}/>} label="Open in Lite editor" />
                     <div className="border-t border-gray-50 my-1" />
                     <MoreMenuItem icon={<Share2 size={14}/>} label="Share" />
                     <MoreMenuItem 
                       icon={<Link size={14}/>} 
                       label="Copy link" 
                       onClick={() => {
                         navigator.clipboard.writeText(window.location.href);
                         alert("Link copied to clipboard!");
                         setShowMoreMenu(false);
                       }} 
                     />
                     <div className="border-t border-gray-50 my-1" />
                     <MoreMenuItem icon={<FolderInput size={14}/>} label="Move" />
                     <MoreMenuItem icon={<FolderInput size={14}/>} label="Copy to" />
                     <MoreMenuItem icon={<Files size={14}/>} label="Duplicate" onClick={() => { onDuplicateNote?.(note); setShowMoreMenu(false); }} />
                     <div className="border-t border-gray-50 my-1" />
                     <MoreMenuItem icon={<TagIcon size={14}/>} label="Edit tags" />
                     <MoreMenuItem icon={<LayoutTemplate size={14}/>} label="Save as Template" />
                     <div className="border-t border-gray-50 my-1" />
                     <MoreMenuItem icon={<Star size={14}/>} label={isShortcut ? "Remove from Shortcuts" : "Add to Shortcuts"} active={isShortcut} onClick={() => { onToggleShortcut?.(); setShowMoreMenu(false); }} />
                     <MoreMenuItem icon={<PlusCircle size={14}/>} label="Pin to Notebook" />
                     <MoreMenuItem icon={<PlusCircle size={14}/>} label="Pin to Home" />
                     <div className="border-t border-gray-50 my-1" />
                     <MoreMenuItem icon={<LayoutGrid size={14}/>} label="Collapsible sections" hasArrow />
                     <div className="border-t border-gray-50 my-1" />
                     <MoreMenuItem icon={<Search size={14}/>} label="Find in note" />
                     <MoreMenuItem icon={<Info size={14}/>} label="Note info" />
                     <MoreMenuItem icon={<Clock size={14}/>} label="Note history" />
                     <div className="border-t border-gray-50 my-1" />
                     <MoreMenuItem icon={<Printer size={14}/>} label="Print" />
                     <MoreMenuItem icon={<Trash2 size={14}/>} label="Move to Trash" isRed onClick={() => { onDeleteNote?.(note.id); setShowMoreMenu(false); }} />
                   </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Insert & Tool Bar */}
      <div className="px-6 py-2 border-b border-transparent flex items-center justify-between bg-white">
        <div className="flex items-center space-x-6 text-xs text-gray-500 font-medium">
           <button className="flex items-center space-x-1 hover:text-gray-900">
             <PlusCircle size={14} className="text-[#00a82d]" />
             <span>Insert</span>
             <ChevronDown size={12} />
           </button>
           <button className="flex items-center space-x-1 hover:text-gray-900">
             <Sparkles size={14} className="text-blue-500" />
             <span>AI Edit</span>
             <ChevronDown size={12} />
           </button>
        </div>
        
        <div className="text-[10px] text-gray-400 font-bold flex items-center space-x-2">
           <Clock size={12} />
           <span>
             {saveLabel || `Edited ${new Date(note.updatedAt || note.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`}
           </span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-12 lg:p-20 custom-scrollbar flex justify-center">
        <div className="w-full max-w-3xl space-y-6">
           <div className="text-[11px] font-medium text-gray-400 uppercase tracking-widest px-0.5">
              Edited {new Date(note.updatedAt || note.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
           </div>
           <input
             type="text"
             value={title}
             onChange={(e) => setTitle(e.target.value)}
             placeholder="Title"
             readOnly={note.isInTrash}
             className="w-full text-4xl font-bold border-none outline-none placeholder-gray-300 text-gray-900 disabled:opacity-60 mb-6 bg-transparent"
           />

           <div className={`rich-editor-container min-h-[100px] [&_.ql-container]:border-none [&_.ql-toolbar]:border-none [&_.ql-toolbar]:bg-transparent ${note.isInTrash ? "pointer-events-none opacity-60" : ""}`}>
             <ReactQuill
               theme="snow"
               value={content}
               onChange={setContent}
               modules={modules}
               readOnly={note.isInTrash}
               placeholder="Start writing, drag files or start from a template"
               className="border-none"
             />
           </div>

           {(content === "" || content === "<p><br></p>") && (
             <div className="pt-8 space-y-4">
                <p className="text-gray-400 text-sm">Start from a template</p>
                <div className="flex items-center space-x-4">
                   <button className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-50 shadow-sm transition-all">
                      <LayoutTemplate size={16} />
                      <span>My templates</span>
                   </button>
                   <button className="text-sm text-gray-500 hover:underline">
                      Discover more templates ↗
                   </button>
                </div>
             </div>
           )}
        </div>
      </div>

      {/* Editor Footer / Tags */}
      <footer className="px-6 py-2 border-t border-gray-50 bg-white flex items-center justify-between">
         <div className="flex items-center space-x-6">
            <button className="text-gray-400 hover:text-gray-900 transition-colors" title="Set reminder">
               <Bell size={18} />
            </button>
            <div className="flex items-center space-x-2 text-xs text-gray-400 cursor-pointer group">
               <PlusCircle size={14} className="group-hover:text-gray-900" />
               <span className="group-hover:text-gray-900">Add tag</span>
            </div>
         </div>
         
         <div className="flex items-center space-x-2">
            <div className="text-[10px] text-gray-300 font-bold uppercase tracking-widest mr-4">
               {note.contentText?.split(/\s+/).filter(Boolean).length || 0} words
            </div>
            <button 
              type="button"
              onClick={() => void handleSave()}
              disabled={note.isInTrash}
              className="px-4 py-1.5 bg-[#00a82d] text-white rounded-md text-[11px] font-bold hover:bg-[#008f26] transition-colors shadow-sm disabled:opacity-40"
            >
              Save Note
            </button>
         </div>
      </footer>
    </div>
  );
};

const MoreMenuItem = ({ icon, label, isRed, hasArrow, active, onClick }: { 
  icon: React.ReactNode; 
  label: string; 
  isRed?: boolean; 
  hasArrow?: boolean;
  active?: boolean;
  onClick?: () => void;
}) => (
  <button 
    onClick={onClick}
    className={`w-full text-left px-4 py-1.5 text-xs flex items-center justify-between hover:bg-gray-50 ${isRed ? "text-red-500" : "text-gray-700"} ${active ? "bg-gray-50" : ""}`}
  >
    <div className="flex items-center space-x-3">
      <span className={isRed ? "text-red-400" : "text-gray-400"}>{icon}</span>
      <span className="font-medium">{label}</span>
    </div>
    {hasArrow && <ChevronRight size={14} className="text-gray-300" />}
  </button>
);

export default NoteEditor;
