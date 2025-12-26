import apiClient from './client';
import type { User, AuthTokens, Study, StudyFilters, PaginationMeta, TrendItem, TrendStats, AnalyticsOverview, StudyAnalytics } from '@/types';

// Auth API
export const authApi = {
  login: async (email: string, password: string): Promise<{ user: User; tokens: AuthTokens }> => {
    const { data } = await apiClient.post('/auth/login', { email, password });
    return data.data;
  },
  register: async (userData: { email: string; password: string; name: string; department: string }): Promise<{ user: User; tokens: AuthTokens }> => {
    const { data } = await apiClient.post('/auth/register', userData);
    return data.data;
  },
  logout: async (): Promise<void> => {
    const refreshToken = localStorage.getItem('air_refresh_token');
    await apiClient.post('/auth/logout', { refreshToken });
  },
  getProfile: async (): Promise<User> => {
    const { data } = await apiClient.get('/auth/profile');
    return data.data;
  },
  updateProfile: async (updates: Partial<User>): Promise<User> => {
    const { data } = await apiClient.patch('/auth/profile', updates);
    return data.data;
  },
};

// Studies API
export const studiesApi = {
  getAll: async (filters: StudyFilters = {}): Promise<{ data: Study[]; meta: PaginationMeta }> => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => { if (v !== undefined && v !== null && v !== '') params.set(k, String(v)); });
    const { data } = await apiClient.get(`/studies?${params}`);
    return data;
  },
  getById: async (id: string): Promise<{ study: Study; related: Study[] }> => {
    const { data } = await apiClient.get(`/studies/${id}`);
    return data.data;
  },
  getFeatured: async (limit = 6): Promise<Study[]> => {
    const { data } = await apiClient.get(`/studies/featured?limit=${limit}`);
    return data.data;
  },
  getRecent: async (limit = 10): Promise<Study[]> => {
    const { data } = await apiClient.get(`/studies/recent?limit=${limit}`);
    return data.data;
  },
  search: async (query: string, limit = 20): Promise<Study[]> => {
    const { data } = await apiClient.get(`/studies/search?q=${encodeURIComponent(query)}&limit=${limit}`);
    return data.data;
  },
  getTags: async (): Promise<string[]> => {
    const { data } = await apiClient.get('/studies/tags');
    return data.data;
  },
  create: async (study: Partial<Study>): Promise<Study> => {
    const { data } = await apiClient.post('/studies', study);
    return data.data;
  },
  update: async (id: string, updates: Partial<Study>): Promise<Study> => {
    const { data } = await apiClient.patch(`/studies/${id}`, updates);
    return data.data;
  },
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/studies/${id}`);
  },
};

// Analytics API
export const analyticsApi = {
  getOverview: async (): Promise<AnalyticsOverview> => {
    const { data } = await apiClient.get('/analytics/overview');
    return data.data;
  },
  getStudyAnalytics: async (): Promise<StudyAnalytics> => {
    const { data } = await apiClient.get('/analytics/studies');
    return data.data;
  },
};

// Trends API
export const trendsApi = {
  getAll: async (filters?: { ring?: string; quadrant?: string }): Promise<TrendItem[]> => {
    const params = new URLSearchParams();
    if (filters?.ring) params.set('ring', filters.ring);
    if (filters?.quadrant) params.set('quadrant', filters.quadrant);
    const { data } = await apiClient.get(`/trends?${params}`);
    return data.data;
  },
  getById: async (id: string): Promise<TrendItem> => {
    const { data } = await apiClient.get(`/trends/${id}`);
    return data.data;
  },
  getStats: async (): Promise<TrendStats> => {
    const { data } = await apiClient.get('/trends/stats');
    return data.data;
  },
};
