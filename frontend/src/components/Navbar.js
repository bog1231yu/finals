import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/authSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav className="bg-crimson-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold hover:text-crimson-100">
          JobsHub
        </Link>

        <div className="flex items-center gap-4">
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="hover:text-crimson-100 transition">
                Login
              </Link>
              <Link to="/register/user" className="hover:text-crimson-100 transition">
                Register as User
              </Link>
              <Link to="/register/company" className="hover:text-crimson-100 transition">
                Register as Company
              </Link>
            </>
          ) : (
            <>
              {user?.role === 'user' && (
                <>
                  <Link to="/jobs" className="hover:text-crimson-100 transition">
                    Browse Jobs
                  </Link>
                  <Link to="/my-applications" className="hover:text-crimson-100 transition">
                    My Applications
                  </Link>
                </>
              )}

              {user?.role === 'company' && (
                <>
                  <Link to="/company/dashboard" className="hover:text-crimson-100 transition">
                    Dashboard
                  </Link>
                  <Link to="/company/create-job" className="hover:text-crimson-100 transition">
                    Post Job
                  </Link>
                  <Link to="/company/applications" className="hover:text-crimson-100 transition">
                    Applications
                  </Link>
                </>
              )}

              {user?.role === 'admin' && (
                <>
                  <Link to="/admin/dashboard" className="hover:text-crimson-100 transition">
                    Admin Panel
                  </Link>
                  <Link to="/admin/companies" className="hover:text-crimson-100 transition">
                    Companies
                  </Link>
                  <Link to="/admin/jobs" className="hover:text-crimson-100 transition">
                    Jobs
                  </Link>
                </>
              )}

              <Link to="/profile" className="hover:text-crimson-100 transition">
                {user?.fullName || user?.companyName}
              </Link>

              <button
                onClick={handleLogout}
                className="bg-crimson-600 hover:bg-crimson-800 px-4 py-2 rounded font-semibold transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
