import api from "./api";

export const getNotes = (notebook) => {
  let url = "/note";
  if (notebook && notebook !== "All") url += `?notebook=${notebook}`;
  return api.get(url);
};

export const createNote = (note) => api.post("/note", note);
export const updateNote = (id, note) => api.put(`/note/${id}`, note);
export const deleteNote = (id) => api.delete(`/note/${id}`);
