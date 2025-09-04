import React, { useState } from "react";
import "./Sidebar.css";
import {
  AiFillHome,
  AiOutlineFile,
  AiOutlineCalendar,
  AiOutlineTag,
} from "react-icons/ai";
import { BiBookmark } from "react-icons/bi";
import { MdTask, MdShare } from "react-icons/md";

import ShortcutPanel from "../ShortcutPanel/ShortcutPanel";

function Sidebar({ selected, onSelect }) {
  const [visiblePanel, setVisiblePanel] = useState("");

  const notebooks = [
    { name: "Home", icon: <AiFillHome /> },
    {
      name: "Shortcuts",
      icon: <BiBookmark />,
      items: ["Add your first shortcut", "Recent note"],
    },
    {
      name: "Notes",
      icon: <AiOutlineFile />,
      items: ["Meeting notes", "Project A plan", "Untitled"],
    },
    { name: "Task", icon: <MdTask />, items: ["Task 1", "Task 2", "Task 3"] },
    {
      name: "File",
      icon: <AiOutlineFile />,
      items: ["File 1", "File 2", "File 3"],
    },
    {
      name: "Calendar",
      icon: <AiOutlineCalendar />,
      items: ["Event 1", "Event 2"],
    },
    {
      name: "Templates",
      icon: <AiOutlineFile />,
      items: ["Template A", "Template B"],
    },
    {
      name: "Notebooks",
      icon: <BiBookmark />,
      items: ["Notebook 1", "Notebook 2"],
    },
    { name: "Tags", icon: <AiOutlineTag />, items: ["Tag1", "Tag2", "Tag3"] },
    {
      name: "Share with me",
      icon: <MdShare />,
      items: ["Shared note 1", "Shared note 2"],
    },
    { name: "Space", icon: <BiBookmark />, items: ["Space 1", "Space 2"] },
    { name: "More", icon: <AiOutlineFile />, items: ["Option 1", "Option 2"] },
  ];

  const handleSelect = (name) => {
    onSelect(name);
    setVisiblePanel((prev) => (prev === name ? "" : name));
  };

  return (
    <div className="sidebar">
      {notebooks.map((nb) => (
        <React.Fragment key={nb.name}>
          <div
            className={`sidebar-item ${selected === nb.name ? "selected" : ""}`}
            onClick={() => handleSelect(nb.name)}
          >
            <span className="icon">{nb.icon}</span>
            <span className="label">{nb.name}</span>
          </div>

          {/* Render panel ngay dưới từng item */}
          {visiblePanel === nb.name && nb.name === "Shortcuts" && (
            <ShortcutPanel items={["Untitled", "Untitled"]} />
          )}

          {visiblePanel === nb.name && nb.name === "Notes" && (
            <NotesPanel visible={true} items={nb.items} />
          )}
          {visiblePanel === nb.name && nb.name === "Task" && (
            <TaskPanel visible={true} items={nb.items} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

export default Sidebar;
