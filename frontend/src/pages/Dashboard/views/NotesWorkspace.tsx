import React, { useCallback, useEffect, useMemo } from "react";
import { useLocation, useParams } from "react-router-dom";
import { FileText } from "lucide-react";
import NoteEditor from "@/components/features/notes/components/NoteEditor";
import NoteListPane from "@/components/features/notes/components/NoteListPane";
import { useDashboard } from "@/context/DashboardContext";
import type { Note } from "@/types/note";
import type { NoteQuery } from "@/services/noteService";

/** Notes + trash + notebook/tag filters; list + editor. */
const NotesWorkspace: React.FC = () => {
  const location = useLocation();
  const params = useParams<{ notebookId?: string; tagId?: string }>();

  const {
    notes,
    fetchNotes,
    handleCreateNote,
    handleUpdateNote,
    handleMoveToTrash,
    handleRestoreNote,
    handlePermanentDelete,
    notebooks,
    tags,
    shortcuts,
    addShortcut,
    removeShortcut,
    debouncedSearch,
    activeNote,
    setActiveNote,
    sortBy,
    setSortBy,
  } = useDashboard();

  const trashMode = location.pathname.endsWith("/trash");

  const buildListParams = useCallback((): NoteQuery => {
    const q = debouncedSearch.trim();
    const base: NoteQuery = trashMode ? { view: "trash" } : { view: "active" };
    const nb = params.notebookId ? Number(params.notebookId) : NaN;
    const tg = params.tagId ? Number(params.tagId) : NaN;
    if (!trashMode && Number.isFinite(nb)) base.notebookId = nb;
    if (!trashMode && Number.isFinite(tg)) base.tagId = tg;
    if (q) base.search = q;
    return base;
  }, [trashMode, debouncedSearch, params.notebookId, params.tagId]);

  useEffect(() => {
    void fetchNotes(buildListParams());
  }, [fetchNotes, buildListParams]);

  const focusId = useMemo(() => {
    const sp = new URLSearchParams(location.search);
    const f = sp.get("focus");
    if (!f) return null;
    const id = Number(f);
    return Number.isFinite(id) ? id : null;
  }, [location.search]);

  useEffect(() => {
    if (notes.length === 0) {
      setActiveNote(null);
      return;
    }
    if (focusId != null) {
      const found = notes.find((n) => n.id === focusId);
      if (found) {
        setActiveNote(found);
        return;
      }
    }
    if (activeNote && notes.some((n) => n.id === activeNote.id)) return;
    setActiveNote(notes[0] ?? null);
  }, [notes, focusId, setActiveNote, activeNote]);

  const filteredNotes = notes.filter(
    (n) =>
      !debouncedSearch.trim() ||
      n.title?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      n.contentText?.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (sortBy === "title") return (a.title || "").localeCompare(b.title || "");
    const dateA = new Date(sortBy === "created" ? a.createdAt : a.updatedAt).getTime();
    const dateB = new Date(sortBy === "created" ? b.createdAt : b.updatedAt).getTime();
    return dateB - dateA;
  });

  const getMenuTitle = () => {
    if (trashMode) return "Trash";
    if (params.notebookId) {
      const nb = notebooks.find((x) => x.id === Number(params.notebookId));
      return nb?.name ?? "Notebook";
    }
    if (params.tagId) {
      const t = tags.find((x) => x.id === Number(params.tagId));
      return t?.name ?? "Tag";
    }
    return "Notes";
  };

  const handleDuplicateNote = async (note: Note) => {
    const newNote = await handleCreateNote({
      title: `${note.title} (Copy)`,
      contentHtml: note.contentHtml,
      contentText: note.contentText,
      notebookId: note.notebookId,
      tagIds: note.tags?.map((t) => t.id) || [],
    });
    if (newNote) setActiveNote(newNote);
  };

  const handleSaveNote = async (noteData: Record<string, unknown> & { id?: number }) => {
    if (noteData.id) {
      const { id, ...rest } = noteData;
      const updated = await handleUpdateNote(id as number, rest);
      if (!updated) throw new Error("Save failed");
      setActiveNote(updated);
    } else {
      const created = await handleCreateNote(noteData);
      if (!created) throw new Error("Create failed");
      setActiveNote(created);
    }
  };

  return (
    <>
      <NoteListPane
        title={getMenuTitle()}
        notes={sortedNotes}
        onDeleteNote={handleMoveToTrash}
        trashMode={trashMode}
        onRestoreNote={(id) => {
          void handleRestoreNote(id);
          if (activeNote?.id === id) setActiveNote(null);
        }}
        onPermanentDelete={(id) => {
          void handlePermanentDelete(id);
          if (activeNote?.id === id) setActiveNote(null);
        }}
        activeNoteId={activeNote?.id}
        onSelectNote={setActiveNote}
        onCreateNote={async () => {
          const nbId = params.notebookId ? Number(params.notebookId) : undefined;
          const created = await handleCreateNote({
            title: "Untitled",
            contentHtml: "",
            contentText: "",
            notebookId: Number.isFinite(nbId) ? nbId : null,
            tagIds: [] as number[],
          });
          if (created) setActiveNote(created);
        }}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <main className="flex-1 flex flex-col overflow-hidden bg-white">
        {activeNote ? (
          <NoteEditor
            note={activeNote}
            onSave={handleSaveNote}
            notebooks={notebooks}
            tags={tags}
            onDeleteNote={(id) => {
              void handleMoveToTrash(id);
              setActiveNote(null);
            }}
            onRestoreNote={() => {
              void handleRestoreNote(activeNote.id);
              setActiveNote(null);
              void fetchNotes({ view: "trash" });
            }}
            onDuplicateNote={handleDuplicateNote}
            isShortcut={shortcuts.some(
              (s) => s.targetId === activeNote.id && (s.targetType === "Note" || s.targetType === 0)
            )}
            onToggleShortcut={() => {
              const existing = shortcuts.find(
                (s) => s.targetId === activeNote.id && (s.targetType === "Note" || s.targetType === 0)
              );
              if (existing) void removeShortcut(existing.id);
              else void addShortcut(activeNote.id, activeNote.title || "Untitled", "Note");
            }}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-300">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-gray-50 rounded-full mx-auto flex items-center justify-center text-gray-200">
                <FileText size={40} />
              </div>
              <p className="font-bold text-gray-500">Select a note to view its content</p>
            </div>
          </div>
        )}
      </main>
    </>
  );
};

export default NotesWorkspace;
