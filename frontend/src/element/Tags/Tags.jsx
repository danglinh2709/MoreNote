import React, { useState } from "react";
import "./Tags.css";
import { FaTag, FaTrash } from "react-icons/fa";

function Tags() {
  const [tags, setTags] = useState([]);
  const [search, setSearch] = useState("");
  const [newTag, setNewTag] = useState("");

  // Thêm tag mới
  const handleAddTag = () => {
    if (newTag.trim() === "") return;
    const tag = {
      id: Date.now(),
      name: newTag.trim(),
      date: new Date().toLocaleString(),
    };
    setTags((prev) => [...prev, tag]);
    setNewTag("");
  };

  // Xóa tag
  const handleDelete = (id) => {
    setTags((prev) => prev.filter((t) => t.id !== id));
  };

  // Lọc theo search
  const filteredTags = tags.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="tags-page">
      {/* Header */}
      <div className="tags-header">
        <h2>Thẻ</h2>
        <div className="tags-add">
          <input
            type="text"
            placeholder="Nhập tên thẻ..."
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddTag()}
          />
          <button onClick={handleAddTag}>+ Thêm</button>
        </div>
      </div>

      {/* Ô tìm kiếm */}
      <div className="tags-search">
        <input
          type="text"
          placeholder="Tìm kiếm thẻ"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Danh sách thẻ */}
      <div className="tags-content">
        {tags.length === 0 ? (
          <div className="tags-empty">
            <div className="tags-icon">🏷️</div>
            <p>
              Bạn chưa có thẻ nào. <br />
              Hãy thêm thẻ để phân loại ghi chú dễ dàng hơn.
            </p>
          </div>
        ) : (
          <table className="tags-table">
            <thead>
              <tr>
                <th>Tên thẻ</th>
                <th>Ngày tạo</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {filteredTags.map((tag) => (
                <tr key={tag.id}>
                  <td className="tag-name">
                    <FaTag className="tag-icon-small" /> {tag.name}
                  </td>
                  <td>{tag.date}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(tag.id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredTags.length === 0 && (
                <tr>
                  <td
                    colSpan="3"
                    style={{ textAlign: "center", color: "#aaa" }}
                  >
                    Không tìm thấy thẻ nào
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

export default Tags;
