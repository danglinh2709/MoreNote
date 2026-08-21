import apiClient from "@/api/client";

export const tagService = {
  getAll: async () => {
    const response = await apiClient.get("Tags");
    return response.data;
  },
  create: async (data: { name: string, color: string }) => {
    const response = await apiClient.post("Tags", data);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await apiClient.delete(`Tags/${id}`);
    return response.data;
  },
};
