import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess, loginFailure } from '../../store/slices/authSlice';
import { authService } from '../../services/authService';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('user');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authService.login({
        email,
        password,
        userType,
      });

      dispatch(
        loginSuccess({
          user: response.data,
          token: response.data.token,
        })
      );

      // Redirect based on role
      if (response.data.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (response.data.role === 'company') {
        navigate('/company/dashboard');
      } else {
        navigate('/jobs');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Login failed';
      setError(errorMessage);
      dispatch(loginFailure(errorMessage));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-crimson-50">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg border-t-4 border-crimson-600">
        <h2 className="text-3xl font-bold text-center mb-8 text-crimson-700">Login to JobsHub</h2>

        {error && (
          <div className="bg-crimson-100 text-crimson-700 p-4 rounded mb-4 border border-crimson-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-crimson-700 font-semibold mb-2">Login as:</label>
            <select
              value={userType}
              onChange={(e) => setUserType(e.target.value)}
              className="w-full px-4 py-2 border-2 border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600 bg-white"
            >
              <option value="user">Regular User</option>
              <option value="company">Company</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-crimson-700 font-semibold mb-2">Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border-2 border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-crimson-700 font-semibold mb-2">Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border-2 border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-crimson-600 text-white font-semibold py-2 rounded-lg hover:bg-crimson-700 disabled:opacity-50 transition"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Don't have an account?{' '}
            <a href="/register/user" className="text-crimson-600 hover:underline font-semibold">
              Register as User
            </a>{' '}
            or{' '}
            <a href="/register/company" className="text-crimson-600 hover:underline font-semibold">
              Register as Company
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
