import apiClient from "@/api/client";
import { Todo } from "@/types/note";

export const todoService = {
  getTodosByNote: async (noteId: string): Promise<Todo[]> => {
    const response = await apiClient.get(`/TodoItem/note/${noteId}`);
    return response.data?.data || [];
  },

  createTodo: async (todo: Partial<Todo>): Promise<Todo> => {
    const response = await apiClient.post("/TodoItem", todo);
    return response.data?.data;
  },

  updateTodo: async (id: string, todo: Partial<Todo>): Promise<Todo> => {
    const response = await apiClient.put(`/TodoItem/${id}`, todo);
    return response.data?.data;
  },

  deleteTodo: async (id: string): Promise<void> => {
    await apiClient.delete(`/TodoItem/${id}`);
  },

  toggleTodo: async (id: string): Promise<Todo> => {
    const response = await apiClient.patch(`/TodoItem/${id}/toggle`);
    return response.data?.data;
  },
};
