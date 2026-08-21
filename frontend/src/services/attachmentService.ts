import apiClient from "@/api/client";

export interface AttachmentDto {
  id: number;
  noteId: number;
  noteTitle?: string | null;
  originalFileName: string;
  contentType: string;
  sizeBytes: number;
  createdAt: string;
}

export const attachmentService = {
  list: async (): Promise<AttachmentDto[]> => {
    const response = await apiClient.get("Attachments");
    return response.data;
  },

  upload: async (noteId: number, file: File): Promise<AttachmentDto> => {
    const form = new FormData();
    form.append("noteId", String(noteId));
    form.append("file", file);
    const response = await apiClient.post("Attachments", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  delete: async (id: number) => {
    await apiClient.delete(`Attachments/${id}`);
  },

  downloadBlob: async (id: number) => {
    const response = await apiClient.get(`Attachments/${id}/file`, {
      responseType: "blob",
    });
    return response.data as Blob;
  },
};