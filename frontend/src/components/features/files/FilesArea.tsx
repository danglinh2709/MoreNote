import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Paperclip,
  SlidersHorizontal,
  FileText,
  Image,
  Trash2,
  ArrowDown,
  File,
  Film,
  Music,
} from "lucide-react";
import { attachmentService, AttachmentDto } from "@/services/attachmentService";

interface FileEntry {
  id: number;
  name: string;
  size: number;
  sizeLabel: string;
  type: string;
  date: Date;
  noteTitle?: string;
  noteId: number;
}

type SortField = "recent" | "title" | "size" | "kind";
type TabFilter = "all" | "media" | "docs";

interface FilesAreaProps {
  targetNoteId: number | null;
  onAddFileNote?: () => void;
  onOpenNote?: (noteId: number) => void;
}

const mapDto = (a: AttachmentDto): FileEntry => ({
  id: a.id,
  name: a.originalFileName,
  size: Number(a.sizeBytes),
  sizeLabel:
    a.sizeBytes < 1024
      ? `${a.sizeBytes} B`
      : a.sizeBytes < 1024 * 1024
        ? `${(a.sizeBytes / 1024).toFixed(1)} KB`
        : `${(a.sizeBytes / (1024 * 1024)).toFixed(1)} MB`,
  type: a.contentType || "application/octet-stream",
  date: new Date(a.createdAt),
  noteTitle: a.noteTitle ?? undefined,
  noteId: a.noteId,
});

const getFileIcon = (type: string) => {
  if (type.startsWith("image/"))
    return <Image size={18} className="text-purple-500" />;
  if (type.startsWith("video/"))
    return <Film size={18} className="text-blue-500" />;
  if (type.startsWith("audio/"))
    return <Music size={18} className="text-pink-500" />;
  if (type.includes("pdf"))
    return <FileText size={18} className="text-red-500" />;
  if (type.includes("word") || type.includes("document"))
    return <FileText size={18} className="text-blue-600" />;
  if (type.includes("sheet") || type.includes("excel"))
    return <FileText size={18} className="text-green-600" />;
  return <File size={18} className="text-gray-400" />;
};

const getFileKind = (type: string): string => {
  if (type.startsWith("image/")) return "Image";
  if (type.startsWith("video/")) return "Video";
  if (type.startsWith("audio/")) return "Audio";
  if (type.includes("pdf")) return "PDF";
  if (type.includes("word") || type.includes("document")) return "Document";
  if (type.includes("sheet") || type.includes("excel")) return "Spreadsheet";
  if (type.includes("presentation") || type.includes("powerpoint"))
    return "Presentation";
  return "File";
};

const FilesArea: React.FC<FilesAreaProps> = ({
  targetNoteId,
  onAddFileNote,
  onOpenNote,
}) => {
  const [files, setFiles] = useState<FileEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortField>("recent");
  const [showSort, setShowSort] = useState(false);
  const [showFileSize, setShowFileSize] = useState(true);
  const [showFilePosition, setShowFilePosition] = useState(true);
  const [activeTab, setActiveTab] = useState<TabFilter>("all");
  const [selectedFile, setSelectedFile] = useState<FileEntry | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  const load = async () => {
    setLoading(true);
    try {
      const list = await attachmentService.list();
      setFiles(list.map(mapDto));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node))
        setShowSort(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    if (!targetNoteId) {
      alert("Create or select a note first, then attach files to it.");
      onAddFileNote?.();
      e.target.value = "";
      return;
    }
    try {
      for (const f of Array.from(e.target.files)) {
        await attachmentService.upload(targetNoteId, f);
      }
      await load();
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
    e.target.value = "";
  };

  const handleDelete = async (id: number) => {
    try {
      await attachmentService.delete(id);
      setFiles((prev) => prev.filter((f) => f.id !== id));
      if (selectedFile?.id === id) setSelectedFile(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDownload = async (file: FileEntry) => {
    try {
      const blob = await attachmentService.downloadBlob(file.id);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
    }
  };

  let filtered = files.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase()),
  );

  if (activeTab === "media") {
    filtered = filtered.filter(
      (f) =>
        f.type.startsWith("image/") ||
        f.type.startsWith("video/") ||
        f.type.startsWith("audio/"),
    );
  } else if (activeTab === "docs") {
    filtered = filtered.filter(
      (f) =>
        !f.type.startsWith("image/") &&
        !f.type.startsWith("video/") &&
        !f.type.startsWith("audio/"),
    );
  }

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "title") return a.name.localeCompare(b.name);
    if (sortBy === "size") return b.size - a.size;
    if (sortBy === "kind")
      return getFileKind(a.type).localeCompare(getFileKind(b.type));
    return b.date.getTime() - a.date.getTime();
  });

  const tabs: { key: TabFilter; label: string }[] = [
    { key: "all", label: "Files" },
    { key: "media", label: "Media" },
    { key: "docs", label: "Docs" },
  ];

  const sortOptions: { key: SortField; label: string }[] = [
    { key: "recent", label: "Recent" },
    { key: "title", label: "Title" },
    { key: "size", label: "File size" },
    { key: "kind", label: "File kind" },
  ];

  return (
    <div className="flex flex-1 h-full overflow-hidden bg-white">
      <div className="w-[340px] border-r border-gray-100 flex flex-col shrink-0">
        <div className="px-5 pt-6 pb-3">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">Files</h1>
            <div className="flex items-center space-x-1.5">
              <div className="relative group">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-gray-700 transition-all"
                  title="Add file"
                >
                  <Paperclip size={16} />
                </button>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                onChange={handleFileUpload}
              />

              <div className="relative" ref={sortRef}>
                <button
                  type="button"
                  onClick={() => setShowSort(!showSort)}
                  className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-gray-700 transition-all"
                >
                  <SlidersHorizontal size={16} />
                </button>
                {showSort && (
                  <div className="absolute right-0 top-10 w-52 bg-white border border-gray-100 rounded-xl shadow-2xl z-30 py-2 font-sans">
                    <p className="px-4 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Sort by
                    </p>
                    {sortOptions.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setSortBy(opt.key)}
                        className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between hover:bg-gray-50 ${
                          sortBy === opt.key
                            ? "text-[#00a82d] font-bold"
                            : "text-gray-700"
                        }`}
                      >
                        <span>{opt.label}</span>
                        {sortBy === opt.key && <ArrowDown size={12} />}
                      </button>
                    ))}
                    <div className="border-t border-gray-50 my-1" />
                    <button
                      type="button"
                      onClick={() => setShowFileSize(!showFileSize)}
                      className="w-full text-left px-4 py-2 text-sm flex items-center justify-between hover:bg-gray-50 text-[#00a82d]"
                    >
                      <span>Show file size</span>
                      {showFileSize && (
                        <span className="text-[#00a82d]">✓</span>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowFilePosition(!showFilePosition)}
                      className="w-full text-left px-4 py-2 text-sm flex items-center justify-between hover:bg-gray-50 text-[#00a82d]"
                    >
                      <span>Show file position</span>
                      {showFilePosition && (
                        <span className="text-[#00a82d]">✓</span>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-0 border-b border-gray-100 mb-4">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 text-sm font-bold transition-all border-b-2 -mb-px ${
                  activeTab === tab.key
                    ? "text-gray-900 border-gray-900"
                    : "text-gray-400 border-transparent hover:text-gray-600"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="text-[11px] text-gray-400 mb-2">
            Attachments upload to the current or first note. Target note ID:{" "}
            <span className="font-mono text-gray-600">
              {targetNoteId ?? "—"}
            </span>
          </p>

          <div className="flex items-center bg-gray-50 border border-gray-100 rounded-lg px-3 py-2">
            <Search size={14} className="text-gray-300 mr-2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search file..."
              className="bg-transparent outline-none text-sm w-full placeholder-gray-300"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {loading ? (
            <p className="text-center text-sm text-gray-400 py-12">Loading…</p>
          ) : sorted.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 px-6 text-center space-y-4">
              <div className="w-28 h-28 relative">
                <div className="absolute top-0 left-2 w-16 h-20 bg-yellow-300 rounded-xl rotate-[-8deg] shadow-lg flex items-center justify-center">
                  <div className="space-y-1">
                    <div className="w-8 h-1 bg-yellow-500 rounded" />
                    <div className="w-6 h-1 bg-yellow-500 rounded" />
                    <div className="w-8 h-1 bg-yellow-500 rounded" />
                  </div>
                </div>
                <div className="absolute top-4 left-10 w-14 h-18 bg-purple-200 rounded-xl rotate-[5deg] shadow-lg flex items-center justify-center">
                  <Paperclip
                    size={24}
                    className="text-purple-400 rotate-[-20deg]"
                  />
                </div>
              </div>
              <p className="text-sm font-bold text-gray-900">
                All attachments across your notes
              </p>
              <p
                className="text-xs text-[#00a82d] font-medium cursor-pointer hover:underline"
                onClick={() => fileInputRef.current?.click()}
              >
                Upload a file to attach it to your note
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {sorted.map((file) => (
                <div
                  key={file.id}
                  className={`w-full text-left px-5 py-3 flex items-center space-x-3 hover:bg-gray-50 transition-all group ${
                    selectedFile?.id === file.id
                      ? "bg-blue-50/50 border-l-2 border-blue-500"
                      : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedFile(file)}
                    className="flex flex-1 min-w-0 items-center space-x-3 text-left"
                  >
                    <div className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                      {getFileIcon(file.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {file.name}
                      </p>
                      <div className="flex items-center space-x-2 text-[11px] text-gray-400">
                        {showFileSize && <span>{file.sizeLabel}</span>}
                        {showFileSize && showFilePosition && <span>·</span>}
                        {showFilePosition && (
                          <span>{getFileKind(file.type)}</span>
                        )}
                        {file.noteTitle && (
                          <>
                            <span>·</span>
                            <span className="truncate">{file.noteTitle}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      void handleDelete(file.id);
                    }}
                    className="p-1 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center bg-[#fafafa]">
        {selectedFile ? (
          <div className="text-center space-y-4 max-w-md px-6">
            <div className="w-20 h-20 bg-white rounded-2xl shadow-lg mx-auto flex items-center justify-center border border-gray-100">
              {getFileIcon(selectedFile.type)}
            </div>
            <h3 className="text-lg font-bold text-gray-900">
              {selectedFile.name}
            </h3>
            <div className="text-sm text-gray-400 space-y-1">
              <p>Type: {getFileKind(selectedFile.type)}</p>
              <p>Size: {selectedFile.sizeLabel}</p>
              <p>
                Added:{" "}
                {selectedFile.date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
              {selectedFile.noteTitle && <p>Note: {selectedFile.noteTitle}</p>}
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {onOpenNote && (
                <button
                  type="button"
                  onClick={() => onOpenNote(selectedFile.noteId)}
                  className="px-4 py-2 text-sm font-bold text-[#00a82d] border border-[#00a82d] rounded-full hover:bg-green-50"
                >
                  Open note
                </button>
              )}
              <button
                type="button"
                onClick={() => void handleDownload(selectedFile)}
                className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-full hover:bg-white"
              >
                Download
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(selectedFile.id)}
                className="px-4 py-2 text-sm font-bold text-red-500 border border-red-200 rounded-full hover:bg-red-50"
              >
                <Trash2 size={14} className="inline mr-1" />
                Delete
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-3">
            <h3 className="text-xl font-bold text-gray-400">Select a file</h3>
            <p className="text-sm text-[#00a82d] font-medium">
              Preview and download from the list
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilesArea;
