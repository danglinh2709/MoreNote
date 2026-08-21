import apiClient from "@/api/client";
import type { Note } from "@/types/note";
import type { TaskDto } from "@/types/tasks";

export const homeService = {
  getDashboard: async (): Promise<HomeDashboardResponse> => {
    const response = await apiClient.get("home");
    return response.data;
  },

  dismiss: async (type: "banner" | "inspiration", id: string) => {
    await apiClient.post("home/dismiss", { type, id });
  },
};

export interface HomeBanner {
  id: string;
  message: string;
  tone: string;
  linkLabel?: string | null;
  linkHref?: string | null;
}

export interface HomeInspiration {
  id: string;
  title: string;
  description: string;
  iconKey: string;
  templateKind: string;
}

export interface HomeDashboardResponse {
  banners: HomeBanner[];
  inspirations: HomeInspiration[];
  scratchPad: { content: string; updatedAt: string };
  recentNotes: Note[];
  pinnedNotes: Note[];
  dueSoonTasks: TaskDto[];
  stats: {
    activeNoteCount: number;
    notebookCount: number;
    openTaskCount: number;
    tagCount: number;
  };
}
