import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/me'),
};

// Users API
export const usersAPI = {
  getUsers: (params) => api.get('/users', { params }),
  getUser: (id) => api.get(`/users/${id}`),
  createUser: (data) => api.post('/users', data),
  updateUser: (id, data) => api.put(`/users/${id}`, data),
  deleteUser: (id) => api.delete(`/users/${id}`),
};

// Customers API (extends users API)
export const customersAPI = {
  getCustomers: (params) => api.get('/users', { params: { ...params, role: 'customer' } }),
  getCustomer: (id) => api.get(`/users/${id}`),
  createCustomer: (data) => api.post('/users', { ...data, role: 'customer' }),
  updateCustomer: (id, data) => api.put(`/users/${id}`, data),
  deleteCustomer: (id) => api.delete(`/users/${id}`),
  getCustomerTransactions: (customerId, params) => api.get('/transactions', {
    params: { ...params, customer: customerId }
  }),
  addDueAmount: (customerId, data) => api.post(`/users/${customerId}/due-amount`, data),
  collectDueAmount: (customerId, data) => api.post(`/users/${customerId}/collect-due`, data),
};

// Batches API
export const batchesAPI = {
  getBatches: (params) => api.get('/batches', { params }),
  createBatch: (data) => api.post('/batches', data),
  updateBatch: (id, data) => api.put(`/batches/${id}`, data),
  deleteBatch: (id) => api.delete(`/batches/${id}`),
  addStudentToBatch: (batchId, studentId) =>
    api.put(`/batches/${batchId}/students`, { studentId }),
  removeStudentFromBatch: (batchId, studentId) =>
    api.delete(`/batches/${batchId}/students/${studentId}`),
};

// Services API
export const servicesAPI = {
  getServices: (params) => api.get('/services', { params }),
  createService: (data) => api.post('/services', data),
  updateService: (id, data) => api.put(`/services/${id}`, data),
  deleteService: (id) => api.delete(`/services/${id}`),
};

// Service Sales API
export const serviceSalesAPI = {
  getSales: (params) => api.get('/service-sales', { params }),
  createSale: (data) => api.post('/service-sales', data),
  updateSale: (id, data) => api.put(`/service-sales/${id}`, data),
  getStats: (params) => api.get('/service-sales/stats', { params }),
};

// Transactions API
export const transactionsAPI = {
  getTransactions: (params) => api.get('/transactions', { params }),
  createTransaction: (data) => api.post('/transactions', data),
  updateTransaction: (id, data) => api.put(`/transactions/${id}`, data),
  deleteTransaction: (id) => api.delete(`/transactions/${id}`),
  getTransactionStats: (params) => api.get('/transactions/stats', { params }),
};

// Reports API
export const reportsAPI = {
  getDashboard: () => api.get('/reports/dashboard'),
  getRevenue: (params) => api.get('/reports/revenue', { params }),
  getStudents: (params) => api.get('/reports/students', { params }),
  getAnalytics: (params) => api.get('/reports/analytics', { params }),
  getComparison: () => api.get('/reports/comparison'),
  getAdvancedAnalytics: (params) => api.get('/reports/advanced-analytics', { params }),
  getRealTime: () => api.get('/reports/real-time'),
};

// MFS API
export const mfsAPI = {
  getAccounts: () => api.get('/mfs/accounts'),
  createAccount: (data) => api.post('/mfs/accounts', data),
  updateAccount: (id, data) => api.put(`/mfs/accounts/${id}`, data),
  getTransactions: (params) => api.get('/mfs/transactions', { params }),
  createTransaction: (data) => api.post('/mfs/transactions', data),
  getStats: () => api.get('/mfs/stats'),
  getHandCash: () => api.get('/mfs/handcash'),
  updateHandCash: (amount) => api.put('/mfs/handcash', { amount }),
};

// Student Fees API
export const studentFeesAPI = {
  getFees: (params) => api.get('/student-fees', { params }),
  createFee: (data) => api.post('/student-fees', data),
  collectPayment: (feeId, data) => api.post(`/student-fees/${feeId}/payment`, data),
  getStudentSummary: (studentId) => api.get(`/student-fees/summary/${studentId}`),
};

// Settings API
export const settingsAPI = {
  getSettings: () => api.get('/settings'),
  updateCoursePrices: (data) => api.put('/settings/course-prices', data),
};

// Notices API
export const noticesAPI = {
  getNotices: () => api.get('/notices'),
  createNotice: (data) => api.post('/notices', data),
  updateNotice: (id, data) => api.put(`/notices/${id}`, data),
  deleteNotice: (id) => api.delete(`/notices/${id}`),
  markAsRead: (id) => api.post(`/notices/${id}/read`),
};

// Registrations API
export const registrationsAPI = {
  submitApplication: (data) => api.post('/registrations/apply', data),
  getApplications: () => api.get('/registrations'),
  approveApplication: (id) => api.put(`/registrations/${id}/approve`),
  rejectApplication: (id, data) => api.put(`/registrations/${id}/reject`, data),
};

// Attendance API
export const attendanceAPI = {
  checkIn: (data) => api.post('/attendance/checkin', data),
  checkOut: (data) => api.put('/attendance/checkout', data),
  breakOut: (data) => api.put('/attendance/break-out', data),
  breakIn: (data) => api.put('/attendance/break-in', data),
  getAttendance: (params) => api.get('/attendance', { params }),
  getTodayStatus: (params) => api.get('/attendance/today', { params }),
  getReport: (params) => api.get('/attendance/report', { params }),
  recalculate: () => api.put('/attendance/recalculate'),
};

// Salary API
export const salaryAPI = {
  getSalaries: (params) => api.get('/salaries', { params }),
  generateSalary: (data) => api.post('/salaries/generate', data),
  paySalary: (id, data) => api.put(`/salaries/${id}/pay`, data),
  getStats: () => api.get('/salaries/stats'),
};

export default api;