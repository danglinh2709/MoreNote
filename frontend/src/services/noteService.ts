import apiClient from "@/api/client";
import type { NoteListView } from "@/types/note";

export interface NoteQuery {
  notebookId?: number;
  tagId?: number;
  search?: string;
  view?: NoteListView;
}

export const noteService = {
  getAll: async (params?: NoteQuery) => {
    const response = await apiClient.get("Notes", { params });
    return response.data;
  },

  getById: async (id: number) => {
    const response = await apiClient.get(`Notes/${id}`);
    return response.data;
  },

  getVersions: async (id: number) => {
    const response = await apiClient.get(`Notes/${id}/versions`);
    return response.data;
  },

  create: async (noteData: Record<string, unknown>) => {
    const response = await apiClient.post("Notes", noteData);
    return response.data;
  },

  update: async (id: number, noteData: Record<string, unknown>) => {
    const response = await apiClient.put(`Notes/${id}`, noteData);
    return response.data;
  },

  /** Soft delete → trash */
  moveToTrash: async (id: number) => {
    await apiClient.delete(`Notes/${id}`);
  },

  restore: async (id: number) => {
    await apiClient.post(`Notes/${id}/restore`);
  },

  permanentDelete: async (id: number) => {
    await apiClient.delete(`Notes/${id}/permanent`);
  },

  archive: async (id: number) => {
    await apiClient.post(`Notes/${id}/archive`);
  },

  unarchive: async (id: number) => {
    await apiClient.post(`Notes/${id}/unarchive`);
  },
};
