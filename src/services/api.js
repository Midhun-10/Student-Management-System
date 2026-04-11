import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: BASE_URL,
});

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If token is expired / invalid, clear storage and reload
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ── Auth ──────────────────────────────────────────────
export const loginApi = (credentials) =>
  api.post('/api/login', credentials);

// ── Students ──────────────────────────────────────────
export const getAllStudentsApi = () =>
  api.get('/api/students');

export const getStudentByIdApi = (id) =>
  api.get(`/api/students/${id}`);

export const addStudentApi = (data) =>
  api.post('/api/students', data);

export const updateStudentApi = (id, data) =>
  api.put(`/api/students/${id}`, data);

export const deleteStudentApi = (id) =>
  api.delete(`/api/students/${id}`);

export default api;
