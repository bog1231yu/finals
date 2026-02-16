import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Layouts
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterUserPage from './pages/auth/RegisterUserPage';
import RegisterCompanyPage from './pages/auth/RegisterCompanyPage';

// User Pages
import JobListPage from './pages/user/JobListPage';
import JobDetailPage from './pages/user/JobDetailPage';
import MyApplicationsPage from './pages/user/MyApplicationsPage';
import UserProfilePage from './pages/user/UserProfilePage';

// Company Pages
import CompanyDashboard from './pages/company/CompanyDashboard';
import CreateJobPage from './pages/company/CreateJobPage';
import EditJobPage from './pages/company/EditJobPage';
import ManageJobsPage from './pages/company/ManageJobsPage';
import ViewApplicationsPage from './pages/company/ViewApplicationsPage';
import CompanyProfilePage from './pages/company/CompanyProfilePage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminCompaniesPage from './pages/admin/AdminCompaniesPage';
import AdminJobsPage from './pages/admin/AdminJobsPage';

// Home Page
import HomePage from './pages/HomePage';

// Protected Route Component
const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" />;
  }

  return children;
};

function App() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register/user" element={<RegisterUserPage />} />
            <Route path="/register/company" element={<RegisterCompanyPage />} />

            {/* User Routes */}
            <Route path="/jobs" element={<JobListPage />} />
            <Route path="/jobs/:id" element={<JobDetailPage />} />
            <Route
              path="/my-applications"
              element={
                <ProtectedRoute requiredRole="user">
                  <MyApplicationsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  {user?.role === 'user' ? <UserProfilePage /> : <CompanyProfilePage />}
                </ProtectedRoute>
              }
            />

            {/* Company Routes */}
            <Route
              path="/company/dashboard"
              element={
                <ProtectedRoute requiredRole="company">
                  <CompanyDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/company/create-job"
              element={
                <ProtectedRoute requiredRole="company">
                  <CreateJobPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/company/jobs/:id/edit"
              element={
                <ProtectedRoute requiredRole="company">
                  <EditJobPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/company/jobs"
              element={
                <ProtectedRoute requiredRole="company">
                  <ManageJobsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/company/applications"
              element={
                <ProtectedRoute requiredRole="company">
                  <ViewApplicationsPage />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/companies"
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminCompaniesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/jobs"
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminJobsPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
