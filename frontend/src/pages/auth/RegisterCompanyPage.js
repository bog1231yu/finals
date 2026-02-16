import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../../store/slices/authSlice';
import { authService } from '../../services/authService';

const RegisterCompanyPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    companyName: '',
    description: '',
    website: '',
    phone: '',
    address: '',
    city: '',
    country: '',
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
      const response = await authService.registerCompany(formData);

      dispatch(
        loginSuccess({
          user: response.data,
          token: response.data.token,
        })
      );

      navigate('/company/dashboard');
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Registration failed';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-crimson-50">
      <div className="max-w-2xl w-full bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-8 text-crimson-700">Register Your Company</h2>

        {error && (
          <div className="bg-crimson-100 text-crimson-700 p-4 rounded mb-4 border border-crimson-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-4">
              <label className="block text-crimson-700 font-semibold mb-2">Company Name:</label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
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
                className="w-full px-4 py-2 border border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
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
                className="w-full px-4 py-2 border border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
                required
                minLength="6"
              />
            </div>

            <div className="mb-4">
              <label className="block text-crimson-700 font-semibold mb-2">Phone:</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
              />
            </div>

            <div className="mb-4">
              <label className="block text-crimson-700 font-semibold mb-2">Website:</label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
              />
            </div>

            <div className="mb-4">
              <label className="block text-crimson-700 font-semibold mb-2">City:</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-crimson-700 font-semibold mb-2">Address:</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
            />
          </div>

          <div className="mb-4">
            <label className="block text-crimson-700 font-semibold mb-2">Country:</label>
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
            />
          </div>

          <div className="mb-6">
            <label className="block text-crimson-700 font-semibold mb-2">Description:</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
              rows="4"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-crimson-600 text-white font-semibold py-2 rounded-lg hover:bg-crimson-700 transition disabled:opacity-50"
          >
            {loading ? 'Registering...' : 'Register Company'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-crimson-600">
            Already have an account?{' '}
            <a href="/login" className="text-crimson-600 hover:underline font-semibold">
              Login here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterCompanyPage;
