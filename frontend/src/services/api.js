import axios from 'axios';

const API = axios.create({ baseURL: 'https://expense-tracker-app-1-l0oi.onrender.com' });

API.interceptors.request.use((req) => {
    const userString = localStorage.getItem('user');
    if (userString) {
        const user = JSON.parse(userString);
        if (user.token) {
            req.headers.Authorization = `Bearer ${user.token}`;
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
            window.location.href = '/login'; // Force login if token is invalid
        }
        return Promise.reject(error);
    }
);

export default API;