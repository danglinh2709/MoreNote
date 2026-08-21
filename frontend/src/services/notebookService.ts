import apiClient from "@/api/client";

export const notebookService = {
  getAll: async () => {
    const response = await apiClient.get("Notebooks");
    return response.data;
  },
  create: async (data: { name: string }) => {
    const response = await apiClient.post("Notebooks", data);
    return response.data;
  },
  update: async (id: number, data: { name: string }) => {
    const response = await apiClient.put(`Notebooks/${id}`, data);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await apiClient.delete(`Notebooks/${id}`);
    return response.data;
  },
};
