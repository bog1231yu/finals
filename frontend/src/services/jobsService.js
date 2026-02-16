import axiosInstance from './api';

export const jobsService = {
  getApprovedJobs: (filters) => axiosInstance.get('/jobs/approved', { params: filters }),
  getAllJobs: () => axiosInstance.get('/jobs'),
  getJobById: (id) => axiosInstance.get(`/jobs/${id}`),
  getMyJobs: () => axiosInstance.get('/jobs/my-jobs'),
  getJobsByCompany: (companyId) => axiosInstance.get(`/jobs/company/${companyId}`),
  createJob: (data) => axiosInstance.post('/jobs', data),
  updateJob: (id, data) => axiosInstance.patch(`/jobs/${id}`, data),
  deleteJob: (id) => axiosInstance.delete(`/jobs/${id}`),
};
