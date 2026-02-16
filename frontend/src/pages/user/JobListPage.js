import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setJobs, setLoading, setError } from '../../store/slices/jobsSlice';
import { jobsService } from '../../services/jobsService';
import { setFilters } from '../../store/slices/jobsSlice';

const JobListPage = () => {
  const dispatch = useDispatch();
  const { jobs, loading, error, filters } = useSelector((state) => state.jobs);
  const [searchInput, setSearchInput] = useState('');
  const [categoryInput, setCategoryInput] = useState('');
  const [locationInput, setLocationInput] = useState('');

  useEffect(() => {
    fetchJobs();
  }, [filters]);

  const fetchJobs = async () => {
    dispatch(setLoading(true));
    try {
      const response = await jobsService.getApprovedJobs(filters);
      dispatch(setJobs(response.data));
    } catch (err) {
      dispatch(setError(err.response?.data?.message || 'Failed to fetch jobs'));
    }
  };

  const handleSearch = () => {
    dispatch(
      setFilters({
        search: searchInput,
        category: categoryInput,
        location: locationInput,
      })
    );
  };

  return (
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-crimson-700">Available Jobs</h1>

        {/* Filters */}
        <div className="bg-crimson-50 p-6 rounded-lg shadow-lg mb-8 border-l-4 border-crimson-600">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Search jobs..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="px-4 py-2 border-2 border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
            />
          <input
            type="text"
            placeholder="Category"
            value={categoryInput}
            onChange={(e) => setCategoryInput(e.target.value)}
            className="px-4 py-2 border-2 border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
          />
          <input
            type="text"
            placeholder="Location"
            value={locationInput}
            onChange={(e) => setLocationInput(e.target.value)}
            className="px-4 py-2 border-2 border-crimson-200 rounded-lg focus:outline-none focus:border-crimson-600"
          />
          <button
            onClick={handleSearch}
            className="bg-crimson-600 text-white px-4 py-2 rounded-lg hover:bg-crimson-700 transition font-semibold"
          >
            Search
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-crimson-100 text-crimson-700 p-4 rounded-lg mb-4 border border-crimson-300">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-12">
          <p className="text-crimson-600 font-semibold">Loading jobs...</p>
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-12 bg-crimson-50 rounded-lg border border-crimson-200">
          <p className="text-crimson-600 text-lg font-semibold">No jobs found. Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {jobs.map((job) => (
            <div key={job._id} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition border-l-4 border-crimson-600">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <a href={`/jobs/${job._id}`} className="text-2xl font-bold text-crimson-600 hover:text-crimson-700">
                    {job.title}
                  </a>
                  <p className="text-gray-600 mt-1 font-semibold">{job.company?.companyName}</p>
                  <div className="flex gap-4 mt-4 text-sm text-gray-600">
                    <span>📍 {job.location}</span>
                    <span>💼 {job.jobType}</span>
                    {job.minSalary && (
                      <span>💰 {job.minSalary} - {job.maxSalary} {job.currency}</span>
                    )}
                  </div>
                  <p className="text-gray-700 mt-4 line-clamp-2">{job.description}</p>
                </div>
                <a
                  href={`/jobs/${job._id}`}
                  className="bg-crimson-600 text-white px-6 py-2 rounded-lg hover:bg-crimson-700 ml-4 transition font-semibold"
                >
                  View
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </div>
  );
};

export default JobListPage;
