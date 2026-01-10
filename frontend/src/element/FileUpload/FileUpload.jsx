import React, { useState } from "react";
import "./FileUpload.css";
import { FaFileAlt, FaTrash } from "react-icons/fa";

function FileUpload() {
  const [files, setFiles] = useState([]);
  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    const uploaded = Array.from(e.target.files).map((file) => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: (file.size / 1024).toFixed(2) + " KB",
      date: new Date().toLocaleString(),
    }));
    setFiles((prev) => [...prev, ...uploaded]);
  };

  const handleDelete = (id) => {
    setFiles((prev) => prev.filter((file) => file.id !== id));
  };

  const filteredFiles = files.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="file-page">
      {/* Thanh trên (Header) */}
      <div className="file-header">
        <h2>Tập tin</h2>
        <button className="upload-btn">
          + Tải tệp lên
          <input type="file" multiple onChange={handleChange} />
        </button>
      </div>

      {/* Ô tìm kiếm */}
      <div className="file-search">
        <input
          type="text"
          placeholder="Tìm kiếm tập tin"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Nội dung chính */}
      <div className="file-content">
        {files.length === 0 ? (
          <div className="file-empty">
            <div className="file-icon">📎</div>
            <p>
              Quản lý các tập tin quan trọng của bạn trong MoreNote. <br />
              Nhấp vào nút tải tệp ở trên để tải lên tệp đính kèm đầu tiên của
              bạn.
            </p>
          </div>
        ) : (
          <table className="file-table">
            <thead>
              <tr>
                <th>Tên file</th>
                <th>Dung lượng</th>
                <th>Ngày tải</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {filteredFiles.map((file) => (
                <tr key={file.id}>
                  <td className="file-name">
                    <FaFileAlt className="file-icon-small" /> {file.name}
                  </td>
                  <td>{file.size}</td>
                  <td>{file.date}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(file.id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredFiles.length === 0 && (
                <tr>
                  <td
                    colSpan="4"
                    style={{ textAlign: "center", color: "#aaa" }}
                  >
                    Không tìm thấy file nào
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default FileUpload;
