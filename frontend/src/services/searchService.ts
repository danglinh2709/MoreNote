import apiClient from "@/api/client";

export interface SearchParams {
  q?: string;
  notebookId?: number;
  tagId?: number;
  includeTrash?: boolean;
  includeArchived?: boolean;
}

export const searchService = {
  search: async (params: SearchParams) => {
    const response = await apiClient.get("search", { params });
    return response.data;
  },
};
