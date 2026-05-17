import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        await axios.post(
          `${import.meta.env.VITE_API_URL || '/api'}/auth/refresh`,
          {},
          { withCredentials: true }
        );
        return api(originalRequest);
      } catch (refreshError) {
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

export const authApi = {
  register: (name, email, password) => api.post('/auth/register', { name, email, password }),
  login: (email, password) => api.post('/auth/login', { email, password }),
  logout: () => api.post('/auth/logout'),
};

export const groupsApi = {
  getUserGroups: () => api.get('/groups/my'),
  getPublicGroups: (offset = 0, limit = 20) => api.get(`/groups/public?offset=${offset}&limit=${limit}`),
  getGroupDetails: (groupId) => api.get(`/groups/${groupId}`),
  createGroup: (data) => api.post('/groups', data),
  joinGroup: (groupId) => api.post(`/groups/${groupId}/join`),
  addResource: (groupId, data) => api.post(`/groups/${groupId}/resources`, data),
  addMilestone: (groupId, data) => api.post(`/groups/${groupId}/milestones`, data),
  getTasks: () => api.get('/groups/tasks'),
  createTask: (data) => api.post('/groups/tasks', data),
  updateTask: (taskId, data) => api.put(`/groups/tasks/${taskId}`, data),
  getExams: () => api.get('/groups/exams'),
  createExam: (data) => api.post('/groups/exams', data),
};

export default api;