export interface MeProfile {
  id: number;
  username: string;
  email: string;
  plan: string;
  defaultNotebookId?: number | null;
  theme?: string | null;
}
