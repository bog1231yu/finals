import React from 'react';

const AdminCompaniesPage = () => {
  return (
    <div className=\"container mx-auto px-4 py-12\">\n      <h1 className=\"text-4xl font-bold mb-8 text-crimson-700\">Manage Companies</h1>\n      \n      <div className=\"mb-8\">\n        <div className=\"bg-white p-6 rounded-lg shadow-lg border-t-4 border-crimson-600\">\n          <h2 className=\"text-2xl font-bold mb-4 text-crimson-700\">Pending Approval</h2>\n          <p className=\"text-crimson-600\">No pending companies</p>\n        </div>\n      </div>\n\n      <div className=\"bg-white p-6 rounded-lg shadow-lg border-t-4 border-crimson-600\">\n        <h2 className=\"text-2xl font-bold mb-4 text-crimson-700\">All Companies</h2>\n        <p className=\"text-crimson-600\">Companies list will appear here</p>\n      </div>\n    </div>\n  );\n};

export default AdminCompaniesPage;
