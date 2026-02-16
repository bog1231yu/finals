import React from 'react';

const MyApplicationsPage = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-crimson-700">My Job Applications</h1>
      <div className="bg-white p-8 rounded-lg shadow-lg text-center border-t-4 border-crimson-600">
        <p className="text-crimson-600 text-lg">No applications yet. Start applying to jobs!</p>
      </div>
    </div>
  );
};

export default MyApplicationsPage;
