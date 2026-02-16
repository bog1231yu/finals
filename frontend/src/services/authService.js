import axiosInstance from './api';

export const authService = {
  registerUser: (data) => axiosInstance.post('/auth/register/user', data),
  registerCompany: (data) => axiosInstance.post('/auth/register/company', data),
  login: (data) => axiosInstance.post('/auth/login', data),
  getUserProfile: () => axiosInstance.get('/users/profile'),
  updateUserProfile: (data) => axiosInstance.patch('/users/profile', data),
  getCompanyProfile: () => axiosInstance.get('/companies/profile'),
  updateCompanyProfile: (data) => axiosInstance.patch('/companies/profile', data),
};
