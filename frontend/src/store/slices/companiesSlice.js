import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  companies: [],
  totalCompanies: 0,
  currentCompany: null,
  loading: false,
  error: null,
};

const companiesSlice = createSlice({
  name: 'companies',
  initialState,
  reducers: {
    setCompanies: (state, action) => {
      state.companies = action.payload.companies;
      state.totalCompanies = action.payload.total;
      state.loading = false;
    },
    setCurrentCompany: (state, action) => {
      state.currentCompany = action.payload;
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
  setCompanies,
  setCurrentCompany,
  setLoading,
  setError,
  clearError,
} = companiesSlice.actions;
export default companiesSlice.reducer;
