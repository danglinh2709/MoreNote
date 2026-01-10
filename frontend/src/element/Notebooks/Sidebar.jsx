import React, { useState } from "react";
import "./Sidebar.css";
import {
  AiFillHome,
  AiOutlineFile,
  AiOutlineCalendar,
  AiOutlineTag,
  AiFillFile,
} from "react-icons/ai";
import { BiBookmark } from "react-icons/bi";
import { MdTask, MdShare, MdMoreHoriz } from "react-icons/md";

import ShortcutPanel from "../ShortcutPanel/ShortcutPanel";

function Sidebar({ selected, onSelect }) {
  const [visiblePanel, setVisiblePanel] = useState("");

  const notebooks = [
    { name: "Home", icon: <AiFillHome /> },
    { name: "Shortcuts", icon: <BiBookmark /> },
    { name: "Notes", icon: <AiOutlineFile /> },
    { name: "Task", icon: <MdTask /> },
    { name: "File", icon: <AiFillFile /> },
    { name: "Calendar", icon: <AiOutlineCalendar /> },
    { name: "Template", icon: <BiBookmark /> },
    { name: "Notebooks", icon: <BiBookmark /> },
    { name: "Tags", icon: <AiOutlineTag /> },
    { name: "Share with me", icon: <MdShare /> },
    { name: "Space", icon: <BiBookmark /> },
    { name: "More", icon: <MdMoreHoriz /> },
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

          {visiblePanel === nb.name && nb.name === "Shortcuts" && (
            <ShortcutPanel items={["Untitled", "Untitled"]} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

export default Sidebar;
