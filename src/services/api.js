import axios from 'axios';

const API_BASE_URL = '/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const tokens = JSON.parse(localStorage.getItem('aurora_tokens') || '{}');
    if (tokens.access) {
      config.headers.Authorization = `Bearer ${tokens.access}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const tokens = JSON.parse(localStorage.getItem('aurora_tokens') || '{}');
        if (tokens.refresh) {
          const response = await axios.post(`${API_BASE_URL}/auth/token/refresh/`, {
            refresh: tokens.refresh
          });
          
          const newTokens = {
            ...tokens,
            access: response.data.access
          };
          
          localStorage.setItem('aurora_tokens', JSON.stringify(newTokens));
          originalRequest.headers.Authorization = `Bearer ${response.data.access}`;
          
          return api(originalRequest);
        }
      } catch (refreshError) {
        localStorage.removeItem('aurora_tokens');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

// Auth service
export const authService = {
  login: (username, password) => 
    api.post('/auth/login/', { username, password }).then(res => res.data),
  
  register: (userData) => 
    api.post('/auth/register/', userData).then(res => res.data),
  
  logout: (refreshToken) => 
    api.post('/auth/logout/', { refresh_token: refreshToken }).then(res => res.data),
  
  getProfile: () => 
    api.get('/auth/profile/').then(res => res.data),
  
  updateConsent: (consentData) => 
    api.put('/auth/consent/', consentData).then(res => res.data),
};
/*
// Voice service
export const voiceService = {
  processAudio: (audioFile) => {
    const formData = new FormData();
    formData.append('audio', audioFile);
    return api.post('/voice/process-audio/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }).then(res => res.data);
  },
  
  processText: (text) => 
    api.post('/voice/process-text/', { text }).then(res => res.data),
  
  getConversations: () => 
    api.get('/voice/conversations/').then(res => res.data),
  
  deleteConversation: (id) => 
    api.delete(`/voice/conversations/${id}/`).then(res => res.data),
  
  testVoice: (text, emotion) => 
    api.post('/voice/test-voice/', { text, emotion }).then(res => res.data),
  
  stopVoice: () => 
    api.post('/voice/stop-voice/').then(res => res.data),
};
*/

// Voice service
export const voiceService = {
  processAudio: (audioFile) => {
    const formData = new FormData();
    formData.append('audio', audioFile);
    return api.post('/voice/process-audio/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }).then(res => res.data);
  },
  
  processText: (text) => 
    api.post('/voice/process-text/', { text }).then(res => res.data),
  
  getConversations: () => 
    api.get('/voice/conversations/').then(res => res.data),
  
  deleteConversation: (id) => 
    api.delete(`/voice/conversations/${id}/`).then(res => res.data),
  
  testVoice: (text, emotion) => 
    api.post('/voice/test-voice/', { text, emotion }).then(res => res.data),
  
  stopVoice: () => 
    api.post('/voice/stop-voice/').then(res => res.data),
  
  // New method for quick testing
  sendQuickMessage: (message) => 
    api.post('/voice/process-text/', { text: message }).then(res => res.data),
};

// Memory service
export const memoryService = {
  createMemory: (memoryData) => 
    api.post('/memory/create/', memoryData).then(res => res.data),
  
  recallMemories: (query, limit = 5) => 
    api.get(`/memory/recall/?query=${encodeURIComponent(query)}&limit=${limit}`).then(res => res.data),
  
  listMemories: (type = '', page = 1) => 
    api.get(`/memory/list/?type=${type}&page=${page}`).then(res => res.data),
  
  updateMemoryImportance: (memoryId, importance) => 
    api.put(`/memory/${memoryId}/importance/`, { importance_score: importance }).then(res => res.data),
  
  deleteMemory: (memoryId) => 
    api.delete(`/memory/${memoryId}/delete/`).then(res => res.data),
  
  getStats: () => 
    api.get('/memory/stats/').then(res => res.data),
  
  getPreferences: () => 
    api.get('/memory/preferences/').then(res => res.data),
  
  updatePreferences: (preferences) => 
    api.put('/memory/preferences/', preferences).then(res => res.data),
};

export default api;