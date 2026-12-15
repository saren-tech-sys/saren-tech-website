import api from './api';
import { storage } from '../utils/storage';

export const authService = {
  async login(credentials) {
    const { data } = await api.post('/auth/login/', credentials);
    if (data.access) storage.setToken(data.access);
    if (data.refresh) storage.setRefreshToken(data.refresh);
    return data;
  },

  async register(payload) {
    const { data } = await api.post('/auth/register/', payload);
    return data;
  },

  async getProfile() {
    const { data } = await api.get('/auth/me/');
    return data;
  },

  logout() {
    storage.clearTokens();
  },
};
