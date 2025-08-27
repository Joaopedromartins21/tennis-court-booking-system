import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token JWT nas requisições
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Serviços de autenticação
export const authService = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
};

// Serviços de usuários
export const userService = {
  getProfile: (userId) => api.get(`/users/${userId}`),
  updateProfile: (userId, userData) => api.put(`/users/${userId}`, userData),
};

// Serviços de quadras
export const courtService = {
  getAllCourts: () => api.get('/courts'),
  getCourtById: (courtId) => api.get(`/courts/${courtId}`),
  createCourt: (courtData) => api.post('/courts', courtData),
  updateCourt: (courtId, courtData) => api.put(`/courts/${courtId}`, courtData),
  deleteCourt: (courtId) => api.delete(`/courts/${courtId}`),
};

// Serviços de agendamentos
export const bookingService = {
  createBooking: (bookingData) => api.post('/bookings', bookingData),
  getUserBookings: (userId) => api.get(`/bookings/user/${userId}`),
  getCourtBookings: (courtId) => api.get(`/bookings/court/${courtId}`),
  getBookingById: (bookingId) => api.get(`/bookings/${bookingId}`),
  updateBooking: (bookingId, bookingData) => api.put(`/bookings/${bookingId}`, bookingData),
  cancelBooking: (bookingId) => api.delete(`/bookings/${bookingId}`),
};

export default api;

