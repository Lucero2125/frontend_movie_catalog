import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const login = (email, password) => {
  return apiClient.post('/auth/login', { email, password });
};

export const getMovies = (params) => {
  return apiClient.get('/pelicula/all', { params });
};

export const rateMovie = (peliculaId, calificacionValor) => {
  return apiClient.post('/calificacion/rate', { peliculaId, calificacionValor });
};

export const deleteRating = (peliculaId) => {
  return apiClient.delete(`/calificacion/remove/${peliculaId}`);
};

export const getMyRatings = (params) => {
  return apiClient.get('/calificacion/my-ratings', { params });
};
