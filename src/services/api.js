import axios from "axios";


const BASE_URL = import.meta.env.VITE_API_URL + "/api";

const API = axios.create({
  baseURL: BASE_URL,
});

// ===== TOKEN ADD =====
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ===== ERROR HANDLE =====
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

// ===== AUTH =====
export const authAPI = {
  login: (data) => API.post("/auth/login", data),
  signup: (data) => API.post("/auth/signup", data),
};

// ===== SCORES =====
export const scoresAPI = {
  getMyScores: () => API.get("/scores"),
  addScore: (data) => API.post("/scores", data),
  deleteScore: (id) => API.delete(`/scores/${id}`),
};

// ===== DRAW =====
export const drawAPI = {
  getHistory: () => API.get("/draw/history"),
  runDraw: () => API.post("/draw/run"),
};

export default API;