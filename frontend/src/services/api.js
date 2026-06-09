import axios from 'axios';

// The URL now includes /api to match your backend's app.use('/api/...') structure
const API = axios.create({ 
    baseURL: 'https://expense-tracker-app-1-l0oi.onrender.com/api' 
});

API.interceptors.request.use((req) => {
    const userString = localStorage.getItem('user');
    if (userString) {
        try {
            const user = JSON.parse(userString);
            if (user.token) {
                req.headers.Authorization = `Bearer ${user.token}`;
            }
        } catch (error) {
            console.error("Error parsing user from localStorage", error);
        }
    }
    return req;
});

// Automatically handle session expiry
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('user');
            // Redirect to login only if we aren't already there
            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default API;