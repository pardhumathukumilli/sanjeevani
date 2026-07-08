
import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5002/api',
    withCredentials: true, // Important for Cookies
});

// Interceptor to handle 401 (optional)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
            // Could redirect to login here if needed
            // window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;
