import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../../store/slices/authSlice';
import { authService } from '../../services/authService';

const RegisterUserPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    phone: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authService.registerUser(formData);

      dispatch(
        loginSuccess({
          user: response.data,
          token: response.data.token,
        })
      );

      navigate('/jobs');
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Registration failed';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-crimson-50">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg border-t-4 border-crimson-600">
        <h2 className="text-3xl font-bold text-center mb-8 text-crimson-700">Register as User</h2>

        {error && (
          <div className="bg-crimson-100 text-crimson-700 p-4 rounded mb-4 border border-crimson-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-crimson-700 font-semibold mb-2">Full Name:</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full px-4 py-2 border-2 border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-crimson-700 font-semibold mb-2">Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border-2 border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-crimson-700 font-semibold mb-2">Password:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border-2 border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
              required
              minLength="6"
            />
          </div>

          <div className="mb-6">
            <label className="block text-crimson-700 font-semibold mb-2">Phone (Optional):</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border-2 border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-crimson-600 text-white font-semibold py-2 rounded-lg hover:bg-crimson-700 disabled:opacity-50 transition"
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <a href="/login" className="text-blue-600 hover:underline">
              Login here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterUserPage;
