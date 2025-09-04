// const API_URL = "http://localhost:5173/api";

import axios from "axios";

const API = axios.create({
  baseURL: "https://localhost:7030/api",
  headers: { "Content-Type": "application/json" },
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export async function getNotes() {
  const res = await API.get("/notes");
  return res.data;
}

export async function addNotes(note) {
  const res = await API.post("/notes", note);
  return res.data;
}

export async function getTasks() {
  const res = await API.get("/tasks");
  return res.data;
}

export default API;
