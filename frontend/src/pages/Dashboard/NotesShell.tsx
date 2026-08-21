import React from "react";
import { Outlet } from "react-router-dom";

/** Wraps notes sub-routes so the list + editor share one flex row. */
const NotesShell: React.FC = () => (
  <div className="flex flex-1 overflow-hidden w-full min-h-0">
    <Outlet />
  </div>
);

export default NotesShell;
