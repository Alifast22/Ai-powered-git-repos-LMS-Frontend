import axios from 'axios';

const API_BASE_URL = 'https://localhost:5001/api'; // Your .NET Core API URL

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor for Multi-Tenancy
apiClient.interceptors.request.use((config) => {
  const tenantId = localStorage.getItem('tenantId');
  if (tenantId) {
    config.headers['X-Tenant-Id'] = tenantId;
  }
  return config;
});

export const repositoryService = {
  connect: (repoUrl: string) => apiClient.post('/repository/connect', { repoUrl }),
  analyze: (repoId: string) => apiClient.get(`/repository/${repoId}/analyze`),
  getCourses: () => apiClient.get('/courses'),
};

export const authService = {
  login: (credentials: any) => apiClient.post('/auth/login', credentials),
  signup: (userData: any) => apiClient.post('/auth/signup', userData),
};
