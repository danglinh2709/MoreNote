import React, { createContext, useContext, useState } from "react";
import { useNotes } from "@/hooks/useNotes";
import { useNotebooks } from "@/hooks/useNotebooks";
import { useTags } from "@/hooks/useTags";
import { useShortcuts } from "@/hooks/useShortcuts";
import type { Note } from "@/types/note";

type NotesApi = ReturnType<typeof useNotes>;
type NotebooksApi = ReturnType<typeof useNotebooks>;
type TagsApi = ReturnType<typeof useTags>;
type ShortcutsApi = ReturnType<typeof useShortcuts>;

export interface DashboardContextValue
  extends NotesApi, NotebooksApi, TagsApi, ShortcutsApi {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  debouncedSearch: string;
  setDebouncedSearch: (q: string) => void;
  activeNote: Note | null;
  setActiveNote: React.Dispatch<React.SetStateAction<Note | null>>;
  sortBy: string;
  setSortBy: (s: string) => void;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const notesApi = useNotes();
  const notebooksApi = useNotebooks();
  const tagsApi = useTags();
  const shortcutsApi = useShortcuts();

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [activeNote, setActiveNote] = useState<Note | null>(null);
  const [sortBy, setSortBy] = useState<string>("updated");

  React.useEffect(() => {
    const t = window.setTimeout(() => setDebouncedSearch(searchQuery), 400);
    return () => window.clearTimeout(t);
  }, [searchQuery]);

  const value: DashboardContextValue = {
    ...notesApi,
    ...notebooksApi,
    ...tagsApi,
    ...shortcutsApi,
    searchQuery,
    setSearchQuery,
    debouncedSearch,
    setDebouncedSearch,
    activeNote,
    setActiveNote,
    sortBy,
    setSortBy,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};

export function useDashboard(): DashboardContextValue {
  const ctx = useContext(DashboardContext);
  if (!ctx)
    throw new Error("useDashboard must be used within DashboardProvider");
  return ctx;
}
