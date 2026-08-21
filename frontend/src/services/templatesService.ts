import apiClient from "@/api/client";

export interface NoteTemplateDto {
  id: number;
  title: string;
  contentHtml: string;
  contentText: string;
  createdAt: string;
  updatedAt: string;
}

export const templatesService = {
  list: async (): Promise<NoteTemplateDto[]> => {
    const res = await apiClient.get("Templates");
    return res.data;
  },
  create: async (body: { title: string; contentHtml?: string; contentText?: string }) => {
    const res = await apiClient.post<NoteTemplateDto>("Templates", body);
    return res.data;
  },
  delete: async (id: number) => {
    await apiClient.delete(`Templates/${id}`);
  },
};
