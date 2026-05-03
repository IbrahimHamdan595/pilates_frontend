import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT from localStorage on every request
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('access_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally — redirect to login
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  },
);

export default api;

// ── Typed helpers ──────────────────────────────────────────
export const authApi = {
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data).then((r) => r.data.data),
  register: (data: { name: string; email: string; password: string; phone?: string }) =>
    api.post('/auth/register', data).then((r) => r.data.data),
  profile: () => api.get('/auth/profile').then((r) => r.data.data),
};

export const usersApi = {
  list: (role?: string) =>
    api.get('/users', { params: { role } }).then((r) => r.data.data),
  get: (id: string) => api.get(`/users/${id}`).then((r) => r.data.data),
  create: (data: object) => api.post('/users', data).then((r) => r.data.data),
  update: (id: string, data: object) =>
    api.patch(`/users/${id}`, data).then((r) => r.data.data),
  remove: (id: string) => api.delete(`/users/${id}`).then((r) => r.data.data),
  stats: () => api.get('/users/stats').then((r) => r.data.data),
};

export const bookingsApi = {
  list: (params?: object) =>
    api.get('/bookings', { params }).then((r) => r.data.data),
  my: () => api.get('/bookings/my').then((r) => r.data.data),
  get: (id: string) => api.get(`/bookings/${id}`).then((r) => r.data.data),
  create: (data: object) => api.post('/bookings', data).then((r) => r.data.data),
  update: (id: string, data: object) =>
    api.patch(`/bookings/${id}`, data).then((r) => r.data.data),
  cancel: (id: string) => api.delete(`/bookings/${id}`).then((r) => r.data.data),
  slots: (trainerId: string, date: string, serviceId: string) =>
    api
      .get('/bookings/available-slots', {
        params: { trainer_id: trainerId, date, service_id: serviceId },
      })
      .then((r) => r.data.data),
  stats: () => api.get('/bookings/stats').then((r) => r.data.data),
};

export const servicesApi = {
  list: () => api.get('/services').then((r) => r.data.data),
  get: (id: string) => api.get(`/services/${id}`).then((r) => r.data.data),
  create: (data: object) => api.post('/services', data).then((r) => r.data.data),
  update: (id: string, data: object) =>
    api.patch(`/services/${id}`, data).then((r) => r.data.data),
  remove: (id: string) => api.delete(`/services/${id}`).then((r) => r.data.data),
};

export const trainersApi = {
  list: () => api.get('/trainers').then((r) => r.data.data),
  get: (id: string) => api.get(`/trainers/${id}`).then((r) => r.data.data),
  create: (data: object) => api.post('/trainers', data).then((r) => r.data.data),
  update: (id: string, data: object) =>
    api.patch(`/trainers/${id}`, data).then((r) => r.data.data),
  remove: (id: string) => api.delete(`/trainers/${id}`).then((r) => r.data.data),
  availability: (id: string) =>
    api.get(`/trainers/${id}/availability`).then((r) => r.data.data),
  setAvailability: (id: string, data: object) =>
    api.post(`/trainers/${id}/availability`, data).then((r) => r.data.data),
  bookings: (id: string) =>
    api.get(`/trainers/${id}/bookings`).then((r) => r.data.data),
};

export const paymentsApi = {
  list: () => api.get('/payments').then((r) => r.data.data),
  my: () => api.get('/payments/my').then((r) => r.data.data),
  create: (data: object) => api.post('/payments', data).then((r) => r.data.data),
  stats: () => api.get('/payments/stats').then((r) => r.data.data),
};
