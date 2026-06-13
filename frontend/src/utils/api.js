import axios from 'axios';
import store from '../redux/store.js';

const api = axios.create({
    baseURL: 'http://localhost:5000/api', // Point to backend directly since vite proxy might not be configured
});

api.interceptors.request.use((config) => {
    const { auth: { userInfo } } = store.getState();
    if (userInfo && userInfo.token) {
        config.headers.Authorization = `Bearer ${userInfo.token}`;
    }
    return config;
});

export default api;
