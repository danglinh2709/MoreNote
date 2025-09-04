import React from "react";
import "./FileUpload.css";

function FileUpload({ onFilesSelected }) {
  const handleChange = (e) => {
    const files = Array.from(e.target.files);
    onFilesSelected(files);
  };

  return (
    <div className="file-upload">
      <label className="custom-file-upload">
        <input type="file" onChange={handleChange} multiple />
        Choose Files
      </label>
    </div>
  );
}

export default FileUpload;
