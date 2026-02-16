import axiosInstance from './api';

export const adminService = {
  getDashboardStats: () => axiosInstance.get('/admin/dashboard'),
  getPendingCompanies: () => axiosInstance.get('/admin/companies/pending'),
  getAllCompanies: () => axiosInstance.get('/admin/companies'),
  approveCompany: (id) => axiosInstance.post(`/admin/companies/${id}/approve`),
  rejectCompany: (id, reason) =>
    axiosInstance.post(`/admin/companies/${id}/reject`, { rejectionReason: reason }),
  banCompany: (id) => axiosInstance.post(`/admin/companies/${id}/ban`),
  getPendingJobs: () => axiosInstance.get('/admin/jobs/pending'),
  getAllJobs: () => axiosInstance.get('/admin/jobs'),
  approveJob: (id) => axiosInstance.post(`/admin/jobs/${id}/approve`),
  rejectJob: (id, reason) =>
    axiosInstance.post(`/admin/jobs/${id}/reject`, { rejectionReason: reason }),
};
