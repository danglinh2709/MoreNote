import apiClient from "@/api/client";

export const scratchPadService = {
  get: async () => {
    const res = await apiClient.get("ScratchPad");
    return res.data as { content: string; updatedAt: string };
  },
  put: async (content: string) => {
    const res = await apiClient.put("ScratchPad", { content });
    return res.data as { content: string; updatedAt: string };
  },
};
