import "./NoteList.css";

function NoteList({ notes = [], onDeleteNote }) {
  if (notes.length === 0) {
    return <p className="empty-message">Chưa có ghi chú nào.</p>;
  }

  return (
    <div className="note-list">
      <h2>Danh sách ghi chú</h2>
      <ul>
        {notes.map((note) => (
          <li key={note.id} className="note-item">
            <div>
              <strong>{note.title || "Untitled"}</strong>
              <p
                dangerouslySetInnerHTML={{
                  __html: note.contentHtml.slice(0, 100) + "...",
                }}
              />
              <small>{new Date(note.createdAt).toLocaleString("vi-VN")}</small>

              {/* Hiển thị todo */}
              {note.todos?.length > 0 && (
                <ul className="note-todos">
                  {note.todos.map((todo, i) => (
                    <li
                      key={i}
                      style={{
                        textDecoration: todo.isCompleted
                          ? "line-through"
                          : "none",
                      }}
                    >
                      {todo.title || "Untitled task"}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <button onClick={() => onDeleteNote(note.id)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NoteList;
