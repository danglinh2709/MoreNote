import React from "react";
import { useNavigate } from "react-router-dom";
import FilesArea from "@/components/features/files/FilesArea";
import { useDashboard } from "@/context/DashboardContext";
import { ROUTES } from "@/constants/routes";

const FilesRouteView: React.FC = () => {
  const navigate = useNavigate();
  const { notes, handleCreateNote, setActiveNote } = useDashboard();

  const targetNoteId = notes[0]?.id ?? null;

  return (
    <div className="flex-1 flex overflow-hidden bg-white">
      <FilesArea
        targetNoteId={targetNoteId}
        onAddFileNote={async () => {
          const created = await handleCreateNote({
            title: "New Attachment",
            contentHtml: "",
            contentText: "",
            notebookId: null,
            tagIds: [] as number[],
          });
          if (created) {
            setActiveNote(created);
            navigate(`${ROUTES.DASHBOARD_NOTES}?focus=${created.id}`);
          }
        }}
        onOpenNote={(id) => {
          const n = notes.find((x) => x.id === id);
          if (n) {
            setActiveNote(n);
            navigate(`${ROUTES.DASHBOARD_NOTES}?focus=${id}`);
          }
        }}
      />
    </div>
  );
};

export default FilesRouteView;
