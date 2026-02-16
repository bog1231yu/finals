import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  applications: [],
  totalApplications: 0,
  currentApplication: null,
  loading: false,
  error: null,
};

const applicationsSlice = createSlice({
  name: 'applications',
  initialState,
  reducers: {
    setApplications: (state, action) => {
      state.applications = action.payload.applications;
      state.totalApplications = action.payload.total;
      state.loading = false;
    },
    setCurrentApplication: (state, action) => {
      state.currentApplication = action.payload;
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearError: (state) => {
      state.error = null;
    },
    addApplication: (state, action) => {
      state.applications.unshift(action.payload);
    },
    updateApplicationStatus: (state, action) => {
      const index = state.applications.findIndex(
        (app) => app._id === action.payload._id
      );
      if (index !== -1) {
        state.applications[index] = action.payload;
      }
    },
  },
});

export const {
  setApplications,
  setCurrentApplication,
  setLoading,
  setError,
  clearError,
  addApplication,
  updateApplicationStatus,
} = applicationsSlice.actions;
export default applicationsSlice.reducer;
