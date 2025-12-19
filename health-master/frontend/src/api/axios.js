import axios from "axios";

const api = axios.create({
  baseURL: "/api", // proxy li drna f vite.config.js
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getHabits = async () => {
  return await api.get("/habits");
};

export const createHabit = async (data) => {
  return await api.post("/habits", data);
};

export const updateHabit = async (id, data) => {
  return await api.put(`/habits/${id}`, data);
};

export const deleteHabit = async (id) => {
  return await api.delete(`/habits/${id}`);
};

// --- Humeurs ---
export const getHumeurs = async () => {
  return await api.get("/humeurs");
};

export const createHumeur = async (data) => {
  return await api.post("/humeurs", data);
};

export const updateHumeur = async (id, data) => {
  return await api.put(`/humeurs/${id}`, data);
};

export const deleteHumeur = async (id) => {
  return await api.delete(`/humeurs/${id}`);
};

// --- Journals ---
export const getJournals = async () => {
  return await api.get("/journals");
};

export const createJournal = async (data) => {
  return await api.post("/journals", data);
};

export const updateJournal = async (id, data) => {
  return await api.put(`/journals/${id}`, data);
};

export const deleteJournal = async (id) => {
  return await api.delete(`/journals/${id}`);
};

export default api;
