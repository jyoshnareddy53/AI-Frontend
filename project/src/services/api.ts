import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8081/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;

export const authApi = {
  login: (email: string, password: string) =>
    api.post("/auth/login", { email, password }),
  register: (data: { firstName: string; lastName: string; email: string; password: string }) =>
    api.post("/auth/register", data),
};

export const resumeApi = {
  upload: (formData: FormData) =>
    api.post("/resume/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  getHistory: () => api.get("/resume/history"),
  delete: (id: string) => api.delete(`/resume/${id}`),
};

export const analysisApi = {
  getByResumeId: (resumeId: string) => api.get(`/analysis/${resumeId}`),
};

export const userApi = {
  getProfile: () => api.get("/user/profile"),
  updateProfile: (data: unknown) => api.put("/user/profile", data),
};
