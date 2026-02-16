import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-crimson-700">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-crimson-600">
          <p className="text-crimson-600">Total Users</p>
          <p className="text-3xl font-bold text-crimson-700">0</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-crimson-600">
          <p className="text-crimson-600">Companies</p>
          <p className="text-3xl font-bold text-crimson-700">0</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-crimson-600">
          <p className="text-crimson-600">Job Postings</p>
          <p className="text-3xl font-bold text-crimson-700">0</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-crimson-600">
          <p className="text-crimson-600">Applications</p>
          <p className="text-3xl font-bold text-crimson-700">0</p>
        </div>
      </div>

      <div className="bg-crimson-50 p-4 rounded-lg mb-8 border border-crimson-200">
        <p className="text-crimson-700">
          <strong>Pending Actions:</strong> You have 0 companies and 0 jobs awaiting approval.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-crimson-600">
        <h2 className="text-2xl font-bold mb-4 text-crimson-700">Management</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a href="/admin/companies" className="bg-crimson-600 text-white px-4 py-2 rounded hover:bg-crimson-700 transition">
            Manage Companies
          </a>
          <a href="/admin/jobs" className="bg-crimson-600 text-white px-4 py-2 rounded hover:bg-crimson-700 transition">
            Manage Jobs
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
