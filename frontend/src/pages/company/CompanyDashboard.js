import React from 'react';

const CompanyDashboard = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-crimson-700\">Company Dashboard</h1>
      <div className=\"grid grid-cols-1 md:grid-cols-4 gap-6 mb-8\">\n        <div className=\"bg-white p-6 rounded-lg shadow-lg border-t-4 border-crimson-600\">\n          <p className=\"text-crimson-600\">Total Jobs Posted</p>\n          <p className=\"text-3xl font-bold text-crimson-700\">0</p>\n        </div>\n        <div className=\"bg-white p-6 rounded-lg shadow-lg border-t-4 border-crimson-600\">\n          <p className=\"text-crimson-600\">Pending Approval</p>\n          <p className=\"text-3xl font-bold text-crimson-700\">0</p>\n        </div>\n        <div className=\"bg-white p-6 rounded-lg shadow-lg border-t-4 border-crimson-600\">\n          <p className=\"text-crimson-600\">Total Applications</p>\n          <p className=\"text-3xl font-bold text-crimson-700\">0</p>\n        </div>\n        <div className=\"bg-white p-6 rounded-lg shadow-lg border-t-4 border-crimson-600\">\n          <p className=\"text-crimson-600\">Active Vacancies</p>\n          <p className=\"text-3xl font-bold text-crimson-700\">0</p>\n        </div>\n      </div>\n\n      <div className=\"bg-white p-8 rounded-lg shadow-lg border-t-4 border-crimson-600\">\n        <h2 className=\"text-2xl font-bold mb-4 text-crimson-700\">Recent Activities</h2>\n        <p className=\"text-crimson-600\">No recent activities</p>\n      </div>\n    </div>\n  );\n};

export default CompanyDashboard;
