export interface Tag {
  id: number;
  name: string;
  color: string;
}

export interface Notebook {
  id: number;
  name: string;
  userId?: number;
  createdAt: string;
  updatedAt: string;
  noteCount: number;
}

export interface Note {
  id: number;
  title: string;
  contentHtml: string;
  contentText: string;
  summaryText?: string | null;
  createdAt: string;
  updatedAt: string;
  contentVersion: number;
  isArchived: boolean;
  isInTrash: boolean;
  trashedAt?: string | null;
  notebookId?: number;
  notebookName?: string;
  tags: Tag[];
}

export interface CreateNoteInput {
  title: string;
  contentHtml: string;
  contentText: string;
  notebookId?: number | null;
  tagIds?: number[];
}

export type UpdateNoteInput = Partial<CreateNoteInput> & {
  expectedContentVersion?: number;
};

export type NoteListView = "active" | "trash" | "archived" | "all";
