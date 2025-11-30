import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.kendra.com.co.com', // Cambia por tu URL real o usa variables de entorno
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar token si ya está logueado
api.interceptors.request.use((config) => {
  // Opcional: agregar token si ya existe
  return config;
});

export default api;