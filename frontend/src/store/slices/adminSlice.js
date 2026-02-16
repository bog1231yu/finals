import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  stats: null,
  pendingCompanies: [],
  pendingJobs: [],
  allCompanies: [],
  allJobs: [],
  loading: false,
  error: null,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    setStats: (state, action) => {
      state.stats = action.payload;
      state.loading = false;
    },
    setPendingCompanies: (state, action) => {
      state.pendingCompanies = action.payload;
      state.loading = false;
    },
    setPendingJobs: (state, action) => {
      state.pendingJobs = action.payload;
      state.loading = false;
    },
    setAllCompanies: (state, action) => {
      state.allCompanies = action.payload;
      state.loading = false;
    },
    setAllJobs: (state, action) => {
      state.allJobs = action.payload;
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
  },
});

export const {
  setStats,
  setPendingCompanies,
  setPendingJobs,
  setAllCompanies,
  setAllJobs,
  setLoading,
  setError,
  clearError,
} = adminSlice.actions;
export default adminSlice.reducer;
