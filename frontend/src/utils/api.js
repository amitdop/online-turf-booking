import axios from 'axios';
import store from '../redux/store.js';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api',
});

export const getAssetUrl = (path) => {
    if (!path) return '';
    if (/^https?:\/\//i.test(path)) return path;

    const apiUrl = new URL(api.defaults.baseURL, window.location.origin);
    apiUrl.pathname = apiUrl.pathname.replace(/\/api\/?$/, '/');
    return new URL(path.replace(/^\/+/, ''), apiUrl).toString();
};

api.interceptors.request.use((config) => {
    const { auth: { userInfo } } = store.getState();
    if (userInfo && userInfo.token) {
        config.headers.Authorization = `Bearer ${userInfo.token}`;
    }
    return config;
});

export default api;
