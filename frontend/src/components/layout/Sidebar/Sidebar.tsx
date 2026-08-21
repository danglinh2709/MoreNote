import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Plus,
  Home,
  FileText,
  CheckSquare,
  Folder,
  Tag as TagIcon,
  ChevronDown,
  ChevronRight,
  Search,
  Star,
  File,
  Calendar as CalendarIcon,
  LayoutTemplate,
  Users,
  Trash2,
  MoreHorizontal,
  Settings,
  Bell,
  LayoutGrid,
} from "lucide-react";
import type { Notebook, Tag } from "@/types/note";
import { ROUTES } from "@/constants/routes";
import {
  SIDEBAR_PRIMARY_NAV,
  SIDEBAR_SECONDARY_NAV,
  SIDEBAR_NOTEBOOK_SECTION,
  SIDEBAR_TAGS_SECTION,
  isSidebarItemActive,
  type SidebarIconId,
  type SidebarNavItem,
} from "@/config/sidebarNavigation";

const ICON_MAP: Record<SidebarIconId, React.ComponentType<{ size?: number; className?: string }>> = {
  home: Home,
  star: Star,
  fileText: FileText,
  checkSquare: CheckSquare,
  file: File,
  calendar: CalendarIcon,
  layoutTemplate: LayoutTemplate,
  folder: Folder,
  tag: TagIcon,
  users: Users,
  trash: Trash2,
  layoutGrid: LayoutGrid,
  moreHorizontal: MoreHorizontal,
};

interface SidebarProps {
  notebooks: Notebook[];
  tags: Tag[];
  onAddNotebook: (name: string) => void;
  onAddTag: (name: string) => void;
  shortcuts: Array<{ id: number; targetId: number; targetName: string; targetType: string | number }>;
  recentNotes: Array<{ id: number; title?: string }>;
  onRemoveShortcut: (id: number) => void;
  onSearchChange?: (query: string) => void;
  userLabel?: string;
  onSignOut?: () => void;
  onCreateNote: () => void;
  onNavigateToNewFileNote?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  notebooks,
  tags,
  onAddNotebook,
  onAddTag,
  shortcuts,
  recentNotes,
  onRemoveShortcut,
  onSearchChange,
  userLabel,
  onSignOut,
  onCreateNote,
  onNavigateToNewFileNote,
}) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [expanded, setExpanded] = useState<string[]>([SIDEBAR_NOTEBOOK_SECTION.id, SIDEBAR_TAGS_SECTION.id]);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  const homeItem = SIDEBAR_PRIMARY_NAV[0];
  const restPrimary = useMemo(() => SIDEBAR_PRIMARY_NAV.slice(1), []);

  const toggleExpand = (name: string) => {
    setExpanded((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));
  };

  const handleAddClick = (e: React.MouseEvent, type: "Notebook" | "Tag") => {
    e.stopPropagation();
    const name = window.prompt(`Enter ${type} name:`);
    if (name) {
      if (type === "Notebook") onAddNotebook(name);
      else onAddTag(name);
    }
  };

  const goShortcut = (s: SidebarProps["shortcuts"][0]) => {
    if (s.targetType === "Note" || s.targetType === 0) {
      navigate(`${ROUTES.DASHBOARD_NOTES}?focus=${s.targetId}`);
    } else if (s.targetType === "Notebook" || s.targetType === 1) {
      navigate(ROUTES.NOTEBOOK_NOTES(s.targetId));
    } else if (s.targetType === "Tag" || s.targetType === 2) {
      navigate(ROUTES.TAG_NOTES(s.targetId));
    } else {
      navigate(ROUTES.DASHBOARD_NOTES);
    }
  };

  const NavRow = ({ item }: { item: SidebarNavItem }) => {
    const active = isSidebarItemActive(item, pathname);
    const Ico = ICON_MAP[item.icon];
    let accent = "";
    if (!active) {
      if (item.id === "tasks") accent = "text-[#a466ff]";
      if (item.id === "calendar") accent = "text-[#ff9d2e]";
    }
    return (
      <button
        type="button"
        onClick={() => navigate(item.to)}
        className={`w-full flex items-center space-x-3 px-3 py-1.5 rounded-md transition-all text-sm font-medium ${
          active ? "bg-gray-200/50 text-gray-900 font-bold" : "hover:bg-gray-200/50 text-gray-600 hover:text-gray-900"
        }`}
      >
        <Ico size={18} className={active ? "text-gray-900" : accent} />
        <span className="truncate">{item.label}</span>
      </button>
    );
  };

  return (
    <aside className="w-64 h-screen bg-[#f7f7f5] text-gray-600 flex flex-col border-r border-gray-100 shrink-0 font-sans">
      <div className="p-4 space-y-4">
        <div className="flex items-center space-x-2 bg-white rounded-md px-3 py-1.5 border border-gray-200 focus-within:border-gray-400 transition-all shadow-sm">
          <Search size={14} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            onChange={(e) => onSearchChange?.(e.target.value)}
            className="bg-transparent border-none outline-none text-sm w-full text-gray-900 placeholder-gray-400"
          />
        </div>

        <div className="flex items-center space-x-1">
          <button
            type="button"
            onClick={() => onCreateNote()}
            className="flex-1 flex items-center justify-center space-x-2 bg-[#00a82d] hover:bg-[#008f26] text-white rounded-l-full py-2 px-4 transition-colors font-bold text-sm shadow-lg overflow-hidden"
          >
            <Plus size={18} strokeWidth={3} className="shrink-0" />
            <span className="truncate">Note</span>
          </button>
          <div className="flex items-center bg-[#00a82d] rounded-r-full py-[7px] pr-2 space-x-1 border-l border-[#008f26]">
            <button
              type="button"
              onClick={() => navigate(ROUTES.DASHBOARD_TASKS)}
              className="p-1 hover:bg-[#008f26] rounded text-white transition-colors"
              title="Tasks"
            >
              <CheckSquare size={16} />
            </button>
            <button
              type="button"
              onClick={() => navigate(ROUTES.DASHBOARD_CALENDAR)}
              className="p-1 hover:bg-[#008f26] rounded text-white transition-colors"
              title="Calendar"
            >
              <CalendarIcon size={16} />
            </button>
            <button
              type="button"
              onClick={() => onNavigateToNewFileNote?.()}
              className="p-1 hover:bg-[#008f26] rounded text-white transition-colors"
              title="New note with file"
            >
              <File size={16} />
            </button>
            <button type="button" className="p-1 hover:bg-[#008f26] rounded text-white transition-colors" title="More">
              <MoreHorizontal size={16} />
            </button>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 space-y-0.5 custom-scrollbar pb-10">
        {homeItem && <NavRow item={homeItem} />}

        <div className="rounded-md">
          <button
            type="button"
            onClick={() => setShortcutsOpen((o) => !o)}
            className={`w-full flex items-center space-x-3 px-3 py-1.5 rounded-md transition-all text-sm font-medium ${
              shortcutsOpen ? "bg-gray-200/50 text-gray-900 font-bold" : "hover:bg-gray-200/50 text-gray-600 hover:text-gray-900"
            }`}
          >
            <Star size={18} className={shortcutsOpen ? "text-yellow-500" : ""} />
            <span className="flex-1 text-left truncate">Shortcuts</span>
            {shortcutsOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>

          {shortcutsOpen && (
            <div className="mx-1 mt-1 mb-2 space-y-2">
              {shortcuts.length === 0 ? (
                <div className="p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <p className="text-xs font-bold text-gray-800 mb-1">Add your first shortcut</p>
                  <p className="text-[11px] text-gray-500 leading-relaxed">
                    Click the <span className="text-gray-400">...</span> icon on a note, notebook, stack or tag to add it
                    here.
                  </p>
                </div>
              ) : (
                <div className="space-y-0.5">
                  {shortcuts.map((s) => (
                    <div key={s.id} className="group flex items-center gap-0">
                      <button
                        type="button"
                        onClick={() => goShortcut(s)}
                        className="flex-1 text-left flex items-center space-x-2 px-2 py-1 text-[12px] text-gray-600 hover:bg-gray-200/50 hover:text-gray-900 rounded transition-all min-w-0"
                      >
                        <FileText size={13} className="text-gray-400 shrink-0" />
                        <span className="truncate">{s.targetName}</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          void onRemoveShortcut(s.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 p-1"
                        aria-label="Remove shortcut"
                      >
                        <span className="text-xs">×</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {recentNotes.length > 0 && (
                <div>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1 px-1">Recent Notes</p>
                  {recentNotes.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => navigate(`${ROUTES.DASHBOARD_NOTES}?focus=${n.id}`)}
                      className="w-full text-left flex items-center space-x-2 px-2 py-1 text-[12px] text-gray-600 hover:bg-gray-200/50 hover:text-gray-900 rounded transition-all"
                    >
                      <FileText size={13} className="text-gray-400" />
                      <span className="truncate">{n.title || "Untitled"}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {restPrimary.map((item) => (
          <NavRow key={item.id} item={item} />
        ))}

        <div className="h-4" />

        <CollapsibleMenu
          icon={React.createElement(ICON_MAP[SIDEBAR_NOTEBOOK_SECTION.icon], { size: 18 })}
          label={SIDEBAR_NOTEBOOK_SECTION.label}
          isExpanded={expanded.includes(SIDEBAR_NOTEBOOK_SECTION.id)}
          onToggle={() => toggleExpand(SIDEBAR_NOTEBOOK_SECTION.id)}
          onAdd={(e: React.MouseEvent) => handleAddClick(e, "Notebook")}
        >
          {notebooks.map((nb) => {
            const to = ROUTES.NOTEBOOK_NOTES(nb.id);
            const active = pathname === to;
            return (
              <SubMenuItem
                key={nb.id}
                label={nb.name}
                active={active}
                onClick={() => navigate(to)}
              />
            );
          })}
        </CollapsibleMenu>

        <CollapsibleMenu
          icon={React.createElement(ICON_MAP[SIDEBAR_TAGS_SECTION.icon], { size: 18 })}
          label={SIDEBAR_TAGS_SECTION.label}
          isExpanded={expanded.includes(SIDEBAR_TAGS_SECTION.id)}
          onToggle={() => toggleExpand(SIDEBAR_TAGS_SECTION.id)}
          onAdd={(e: React.MouseEvent) => handleAddClick(e, "Tag")}
        >
          {tags.map((tag) => {
            const to = ROUTES.TAG_NOTES(tag.id);
            const active = pathname === to;
            return (
              <SubMenuItem key={tag.id} label={tag.name} active={active} onClick={() => navigate(to)} />
            );
          })}
        </CollapsibleMenu>

        {SIDEBAR_SECONDARY_NAV.map((item) => (
          <NavRow key={item.id} item={item} />
        ))}
      </nav>

      <div className="px-4 pb-4 space-y-4">
        <button
          type="button"
          className="w-full flex items-center justify-center space-x-2 bg-yellow-400 hover:bg-yellow-500 text-black rounded-lg py-2 px-4 transition-colors font-bold text-sm shadow-sm"
        >
          <Plus size={16} strokeWidth={3} />
          <span>Upgrade</span>
        </button>

        <div className="flex items-center justify-between group border-t border-gray-200 pt-4">
          <button
            type="button"
            onClick={onSignOut}
            className="flex items-center space-x-2 text-left min-w-0 flex-1 rounded-md hover:bg-gray-200/50 px-1 py-0.5 -mx-1"
          >
            <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-[12px] font-bold shrink-0 border border-gray-300">
              {(userLabel || "U").slice(0, 1).toUpperCase()}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-gray-900 text-xs font-bold truncate">{userLabel || "Account"}</span>
              <span className="text-gray-500 text-[10px]">Free · Sign out</span>
            </div>
          </button>
          <div className="flex items-center space-x-2 text-gray-400 shrink-0">
            <Bell size={16} className="hover:text-gray-900 transition-colors cursor-pointer" />
            <Settings size={16} className="hover:text-gray-900 transition-colors cursor-pointer" />
          </div>
        </div>
      </div>
    </aside>
  );
};

const CollapsibleMenu = ({
  icon,
  label,
  isExpanded,
  onToggle,
  onAdd,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  isExpanded: boolean;
  onToggle: () => void;
  onAdd: (e: React.MouseEvent) => void;
  children: React.ReactNode;
}) => (
  <div className="space-y-0.5">
    <div
      className="group w-full flex items-center justify-between pr-2 hover:bg-gray-200/50 rounded-md transition-all cursor-pointer text-gray-600"
      onClick={onToggle}
      onKeyDown={(e) => e.key === "Enter" && onToggle()}
      role="button"
      tabIndex={0}
    >
      <div className="flex items-center space-x-3 px-3 py-1.5 text-sm font-medium">
        <span className="text-gray-400">{isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}</span>
        <span>{icon}</span>
        <span>{label}</span>
      </div>
      <button
        type="button"
        onClick={(e: React.MouseEvent) => {
          e.stopPropagation();
          onAdd(e);
        }}
        className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-gray-900 transition-opacity"
      >
        <Plus size={14} />
      </button>
    </div>
    {isExpanded && <div className="pl-4 pb-2">{children}</div>}
  </div>
);

const SubMenuItem = ({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full flex items-center space-x-2 px-3 py-1 text-sm rounded-md transition-all text-gray-600 ${
      active ? "bg-gray-200/50 text-gray-900 font-bold" : "hover:bg-gray-200/50 hover:text-gray-900"
    }`}
  >
    <FileText size={14} className={active ? "text-gray-900" : "text-gray-400"} />
    <span className="truncate">{label}</span>
  </button>
);

export default Sidebar;
