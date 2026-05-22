import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Local development API server port
});

// Request Interceptor: Automatically inject JWT token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('sharck_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;
