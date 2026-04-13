import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
};

export const analyzeAPI = {
  analyzeAudio: (file) => {
    const formData = new FormData();
    formData.append('audio', file);
    return api.post('/analyze/audio', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  analyzeVideo: (file) => {
    const formData = new FormData();
    formData.append('video', file);
    return api.post('/analyze/video', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  analyzeText: (text) => api.post('/analyze/text', { text }),
};

export const historyAPI = {
  getHistory: () => api.get('/history'),
};

export default api;