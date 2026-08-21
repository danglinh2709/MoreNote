export interface TaskDto {
  id: number;
  title: string;
  description?: string | null;
  dueDate?: string | null;
  reminder?: string | null;
  priority: string;
  isCompleted: boolean;
  isFlagged: boolean;
  noteId?: number | null;
  noteTitle?: string | null;
  createdAt: string;
  updatedAt: string;
}
