import { useState, useCallback } from "react";
import { noteService, NoteQuery } from "@/services/noteService";
import type { Note } from "@/types/note";

function normalizeNote(n: Record<string, unknown>): Note {
  const tags = (n.tags as Note["tags"]) ?? [];
  return {
    id: n.id as number,
    title: (n.title as string) ?? "",
    contentHtml: (n.contentHtml as string) ?? "",
    contentText: (n.contentText as string) ?? "",
    summaryText: (n.summaryText as string) ?? undefined,
    createdAt: (n.createdAt as string) ?? "",
    updatedAt: (n.updatedAt as string) ?? "",
    contentVersion: (n.contentVersion as number) ?? 1,
    isArchived: Boolean(n.isArchived),
    isInTrash: Boolean(n.isInTrash),
    trashedAt: (n.trashedAt as string) ?? undefined,
    notebookId: n.notebookId as number | undefined,
    notebookName: (n.notebookName as string) ?? undefined,
    tags,
  };
}

export const useNotes = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchNotes = useCallback(async (params?: NoteQuery) => {
    setLoading(true);
    try {
      const data = await noteService.getAll(params);
      const list = Array.isArray(data) ? data : [];
      setNotes(list.map((x) => normalizeNote(x as Record<string, unknown>)));
    } catch (error) {
      console.error("Fetch notes error:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleCreateNote = async (noteData: Record<string, unknown>) => {
    try {
      const raw = await noteService.create(noteData);
      const newNote = normalizeNote(raw as Record<string, unknown>);
      setNotes((prev) => [newNote, ...prev]);
      return newNote;
    } catch (error) {
      console.error("Create note error:", error);
    }
  };

  const handleUpdateNote = async (id: number, noteData: Record<string, unknown>) => {
    try {
      const raw = await noteService.update(id, noteData);
      const updated = normalizeNote(raw as Record<string, unknown>);
      setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)));
      return updated;
    } catch (error: unknown) {
      const err = error as { response?: { status?: number; data?: { serverNote?: Note } } };
      if (err.response?.status === 409 && err.response.data?.serverNote) {
        const server = normalizeNote(err.response.data.serverNote as unknown as Record<string, unknown>);
        setNotes((prev) => prev.map((n) => (n.id === id ? server : n)));
        return server;
      }
      console.error("Update note error:", error);
    }
  };

  const handleMoveToTrash = async (id: number) => {
    try {
      await noteService.moveToTrash(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch (error) {
      console.error("Trash note error:", error);
    }
  };

  const handleRestoreNote = async (id: number) => {
    try {
      await noteService.restore(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch (error) {
      console.error("Restore note error:", error);
    }
  };

  const handlePermanentDelete = async (id: number) => {
    try {
      await noteService.permanentDelete(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch (error) {
      console.error("Permanent delete error:", error);
    }
  };

  return {
    notes,
    loading,
    fetchNotes,
    handleCreateNote,
    handleUpdateNote,
    handleMoveToTrash,
    handleRestoreNote,
    handlePermanentDelete,
  };
};
