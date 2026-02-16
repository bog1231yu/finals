import axiosInstance from './api';

export const applicationsService = {
  applyToJob: (data, cvFile) => {
    const formData = new FormData();
    formData.append('jobId', data.jobId);
    if (data.coverLetter) {
      formData.append('coverLetter', data.coverLetter);
    }
    formData.append('cv', cvFile);

    return axiosInstance.post('/applications', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  getMyApplications: () => axiosInstance.get('/applications/my-applications'),
  getApplicationsByJob: (jobId) => axiosInstance.get(`/applications/job/${jobId}`),
  getApplicationsByCompany: () => axiosInstance.get('/applications/company/all'),
  getApplicationById: (id) => axiosInstance.get(`/applications/${id}`),
  updateApplicationStatus: (id, data) => axiosInstance.patch(`/applications/${id}/status`, data),
  getCvDownloadUrl: (id) => axiosInstance.get(`/applications/${id}/cv-download`),
  withdrawApplication: (id) => axiosInstance.delete(`/applications/${id}`),
  getApplicationStats: () => axiosInstance.get('/applications/stats'),
};
