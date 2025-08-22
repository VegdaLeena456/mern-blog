import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // defined in .env
});

export const PostAPI = {
  list: () => api.get("/posts").then((r) => r.data),
  get: (id) => api.get(`/posts/${id}`).then((r) => r.data),
  create: (data) => api.post("/posts", data).then((r) => r.data),
  update: (id, data) => api.put(`/posts/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`/posts/${id}`).then((r) => r.data),
};
