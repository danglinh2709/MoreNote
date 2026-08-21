import React from "react";
import TasksArea from "@/components/features/tasks/TasksArea";
import { useDashboard } from "@/context/DashboardContext";

const TasksRouteView: React.FC = () => {
  const { notes } = useDashboard();
  return (
    <div className="flex-1 flex overflow-hidden min-h-0">
      <TasksArea notes={notes} />
    </div>
  );
};

export default TasksRouteView;
