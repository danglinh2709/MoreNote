import apiClient from "@/api/client";

export const taskService = {
  getAll: async (params?: { noteId?: number; isCompleted?: boolean; priority?: string; search?: string }) => {
    const response = await apiClient.get("Tasks", { params });
    return response.data;
  },

  create: async (taskData: any) => {
    const response = await apiClient.post("Tasks", taskData);
    return response.data;
  },

  update: async (id: number, taskData: any) => {
    const response = await apiClient.put(`Tasks/${id}`, taskData);
    return response.data;
  },

  toggleComplete: async (id: number) => {
    const response = await apiClient.patch(`Tasks/${id}/complete`, {});
    return response.data;
  },

  delete: async (id: number) => {
    await apiClient.delete(`Tasks/${id}`);
  },
};
