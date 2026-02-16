import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const HomePage = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-gradient-to-br from-crimson-50 to-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold text-crimson-700 mb-4">Welcome to JobsHub</h1>
        <p className="text-xl text-crimson-600 mb-8">
          The best platform to find your dream job or hire top talent
        </p>

        <div className="flex gap-4 justify-center mb-12">
          {!isAuthenticated ? (
            <>
              <Link
                to="/jobs"
                className="bg-crimson-600 text-white px-8 py-3 rounded-lg hover:bg-crimson-700 transition font-semibold"
              >
                Browse Jobs
              </Link>
              <Link
                to="/register/company"
                className="bg-crimson-600 text-white px-8 py-3 rounded-lg hover:bg-crimson-700 transition font-semibold"
              >
                Post a Job
              </Link>
            </>
          ) : user?.role === 'user' ? (
            <Link
              to="/jobs"
              className="bg-crimson-600 text-white px-8 py-3 rounded-lg hover:bg-crimson-700 transition font-semibold"
            >
              Browse Jobs
            </Link>
          ) : user?.role === 'company' ? (
            <Link
              to="/company/create-job"
              className="bg-crimson-600 text-white px-8 py-3 rounded-lg hover:bg-crimson-700 transition font-semibold"
            >
              Post a Job
            </Link>
          ) : null}
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-12 text-crimson-700">Why Choose JobsHub?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-crimson-600">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-bold mb-4 text-crimson-700">Easy Search & Filter</h3>
            <p className="text-crimson-600">
              Find jobs by category, location, salary range, and more.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-crimson-600">
            <div className="text-4xl mb-4">📧</div>
            <h3 className="text-xl font-bold mb-4 text-crimson-700">Instant Notifications</h3>
            <p className="text-crimson-600">
              Companies get notified immediately when someone applies.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-crimson-600">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-xl font-bold mb-4 text-crimson-700">Verified Postings</h3>
            <p className="text-crimson-600">
              All job postings are reviewed by our admin team.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-crimson-700 text-white py-12 mt-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Growing Platform</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold">500+</div>
              <p>Active Users</p>
            </div>
            <div>
              <div className="text-4xl font-bold">100+</div>
              <p>Verified Companies</p>
            </div>
            <div>
              <div className="text-4xl font-bold">1000+</div>
              <p>Job Postings</p>
            </div>
            <div>
              <div className="text-4xl font-bold">50+</div>
              <p>Successful Hires</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
