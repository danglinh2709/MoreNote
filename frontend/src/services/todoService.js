import api from "./api";

export const getTodosByNote = (noteId) => api.get(`/TodoItem/note/${noteId}`);
export const createTodo = (todo) => api.post("/TodoItem", todo);
export const updateTodo = (id, todo) => api.put(`/TodoItem/${id}`, todo);
export const deleteTodo = (id) => api.delete(`/TodoItem/${id}`);
export const toggleTodo = (id) => api.patch(`/TodoItem/${id}/toggle`);
