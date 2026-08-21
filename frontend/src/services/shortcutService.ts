import apiClient from "@/api/client";

export const shortcutService = {
  getAll: async () => {
    const response = await apiClient.get("Shortcuts");
    return response.data;
  },

  create: async (data: { targetId: number; targetName: string; targetType: string }) => {
    const response = await apiClient.post("Shortcuts", data);
    return response.data;
  },

  delete: async (id: number) => {
    await apiClient.delete(`Shortcuts/${id}`);
  },
};
