import React, { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { FileText, Sparkles } from "lucide-react";
import Sidebar from "@/components/layout/Sidebar/Sidebar";
import { DashboardProvider, useDashboard } from "@/context/DashboardContext";
import { authService } from "@/services/authService";
import { ROUTES } from "@/constants/routes";

const DashboardChrome: React.FC = () => {
  const navigate = useNavigate();
  const {
    notes,
    notebooks,
    tags,
    addNotebook,
    addTag,
    shortcuts,
    removeShortcut,
    setSearchQuery,
    handleCreateNote,
    setActiveNote,
    fetchNotes,
  } = useDashboard();

  const [userLabel, setUserLabel] = useState("");
  const [showTrialBanner, setShowTrialBanner] = useState(true);

  useEffect(() => {
    authService
      .getMe()
      .then((me) => setUserLabel(me.username || me.email))
      .catch(() => setUserLabel(""));
  }, []);

  useEffect(() => {
    void fetchNotes({ view: "active" });
  }, [fetchNotes]);

  const onCreateNote = async (extra?: { title?: string; contentHtml?: string; contentText?: string }) => {
    const created = await handleCreateNote({
      title: extra?.title ?? "Untitled",
      contentHtml: extra?.contentHtml ?? "",
      contentText: extra?.contentText ?? "",
      notebookId: null,
      tagIds: [] as number[],
    });
    if (created) {
      setActiveNote(created);
      navigate(`${ROUTES.DASHBOARD_NOTES}?focus=${created.id}`);
    }
  };

  const onSignOut = async () => {
    await authService.logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <div className="flex h-screen bg-white font-sans overflow-hidden text-gray-900">
      <Sidebar
        notebooks={notebooks}
        tags={tags}
        onAddNotebook={addNotebook}
        onAddTag={addTag}
        shortcuts={shortcuts}
        recentNotes={notes.slice(0, 3)}
        onRemoveShortcut={removeShortcut}
        onSearchChange={setSearchQuery}
        userLabel={userLabel}
        onSignOut={onSignOut}
        onCreateNote={() => void onCreateNote()}
        onNavigateToNewFileNote={() =>
          void onCreateNote({ title: "New Attachment", contentHtml: "", contentText: "" })
        }
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {showTrialBanner && (
          <div className="bg-yellow-50 px-6 py-2 flex items-center justify-between text-[11px] font-medium text-gray-700">
            <div className="flex items-center space-x-2 min-w-0">
              <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full shrink-0 animate-pulse" />
              <span className="truncate">MoreNote — ghi chú đồng bộ, tổ chức theo notebook &amp; tag.</span>
              <button type="button" className="text-yellow-700 font-bold hover:underline shrink-0">
                Continue
              </button>
            </div>
            <button
              type="button"
              onClick={() => setShowTrialBanner(false)}
              className="p-1 hover:text-gray-900 transition-colors shrink-0"
              aria-label="Dismiss"
            >
              <FileText size={12} className="rotate-45" />
            </button>
          </div>
        )}

        <div className="flex-1 flex overflow-hidden">
          <Outlet />
        </div>
      </div>

      <button
        type="button"
        className="fixed bottom-6 right-6 w-12 h-12 bg-white text-gray-800 border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:shadow-md hover:scale-105 transition-all z-50 group"
        title="Assistant"
      >
        <Sparkles size={20} className="group-hover:text-yellow-500 transition-colors" />
      </button>
    </div>
  );
};

/** Provider + shell; used as the route element for `/dashboard`. */
const DashboardLayout: React.FC = () => (
  <DashboardProvider>
    <DashboardChrome />
  </DashboardProvider>
);

export default DashboardLayout;
