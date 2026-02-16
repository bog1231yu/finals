import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  jobs: [],
  totalJobs: 0,
  currentJob: null,
  loading: false,
  error: null,
  filters: {
    search: '',
    category: '',
    location: '',
    minSalary: null,
    maxSalary: null,
  },
};

const jobsSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    setJobs: (state, action) => {
      state.jobs = action.payload.jobs;
      state.totalJobs = action.payload.total;
      state.loading = false;
    },
    setCurrentJob: (state, action) => {
      state.currentJob = action.payload;
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setJobs,
  setCurrentJob,
  setLoading,
  setError,
  setFilters,
  clearError,
} = jobsSlice.actions;
export default jobsSlice.reducer;
