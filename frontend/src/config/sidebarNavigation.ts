import { ROUTES } from "@/constants/routes";

/** Lucide icon ids resolved in Sidebar – keep JSX out of config */
export type SidebarIconId =
  | "home"
  | "star"
  | "fileText"
  | "checkSquare"
  | "file"
  | "calendar"
  | "layoutTemplate"
  | "folder"
  | "tag"
  | "users"
  | "trash"
  | "layoutGrid"
  | "moreHorizontal";

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: SidebarIconId;
  /** React Router path */
  to: string;
  /** If true, item is active when pathname === to exactly */
  end?: boolean;
  /** Active when pathname starts with this prefix (e.g. /dashboard/notes) */
  matchPrefix?: string;
}

/** Primary items driven by config (not hardcoded in Sidebar JSX) */
export const SIDEBAR_PRIMARY_NAV: SidebarNavItem[] = [
  { id: "home", label: "Home", icon: "home", to: ROUTES.DASHBOARD_HOME, end: true },
  { id: "notes", label: "Notes", icon: "fileText", to: ROUTES.DASHBOARD_NOTES, matchPrefix: "/dashboard/notes" },
  { id: "tasks", label: "Tasks", icon: "checkSquare", to: ROUTES.DASHBOARD_TASKS, end: true },
  { id: "files", label: "Files", icon: "file", to: ROUTES.DASHBOARD_FILES, end: true },
  { id: "calendar", label: "Calendar", icon: "calendar", to: ROUTES.DASHBOARD_CALENDAR, end: true },
  { id: "templates", label: "Templates", icon: "layoutTemplate", to: ROUTES.DASHBOARD_TEMPLATES, end: true },
];

export const SIDEBAR_SECONDARY_NAV: SidebarNavItem[] = [
  { id: "shared", label: "Shared with me", icon: "users", to: ROUTES.DASHBOARD_SHARED, end: true },
  { id: "trash", label: "Trash", icon: "trash", to: ROUTES.DASHBOARD_NOTES_TRASH, end: true },
  { id: "spaces", label: "Spaces", icon: "layoutGrid", to: ROUTES.DASHBOARD_SPACES, end: true },
  { id: "more", label: "More", icon: "moreHorizontal", to: ROUTES.DASHBOARD_MORE, end: true },
];

export interface CollapsibleNavSection {
  id: string;
  label: string;
  icon: SidebarIconId;
}

export const SIDEBAR_NOTEBOOK_SECTION: CollapsibleNavSection = {
  id: "Notebooks",
  label: "Notebooks",
  icon: "folder",
};

export const SIDEBAR_TAGS_SECTION: CollapsibleNavSection = {
  id: "Tags",
  label: "Tags",
  icon: "tag",
};

/** Active state for sidebar items (Notes excludes Trash route). */
export function isSidebarItemActive(item: SidebarNavItem, pathname: string): boolean {
  if (item.id === "notes") {
    if (pathname === ROUTES.DASHBOARD_NOTES_TRASH) return false;
    return (
      pathname === ROUTES.DASHBOARD_NOTES ||
      pathname.startsWith(`${ROUTES.DASHBOARD_NOTES}/notebook/`) ||
      pathname.startsWith(`${ROUTES.DASHBOARD_NOTES}/tag/`)
    );
  }
  if (item.end) return pathname === item.to;
  if (item.matchPrefix) return pathname.startsWith(item.matchPrefix);
  return pathname === item.to;
}
