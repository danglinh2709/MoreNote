import "./NoteList.css";

function NoteList({ notes, onDelete }) {
  if (!notes.length) {
    return <p className="empty-message">Chưa có ghi chú nào.</p>;
  }

  return (
    <div className="note-list">
      <h2>Danh sách ghi chú</h2>
      <ul>
        {notes.map((note) => (
          <li key={note.id || note.title}>
            <div>
              <strong>{note.title}</strong>
              <p>{note.contentHtml.slice(0, 100)}...</p>
              <small>{new Date(note.createdAt).toLocaleString("vi-VN")}</small>
            </div>
            {onDelete && <button onClick={() => onDelete(note.id)}>Xóa</button>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NoteList;
