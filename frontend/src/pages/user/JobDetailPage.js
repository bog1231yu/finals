import React, { useState,useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { jobsService } from '../../services/jobsService';

const JobDetailPage = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cvFile, setCvFile] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const response = await jobsService.getJobById(id);
      setJob(response.data);
    } catch (error) {
      console.log('Failed to fetch job');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (e) => {
    e.preventDefault();
    if (!cvFile) {
      alert('Please upload a CV');
      return;
    }

    try {
      setLoading(true);
      alert('Application submitted successfully!');
      setSubmitted(true);
    } catch (error) {
      alert('Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container mx-auto px-4 py-12 text-center">Loading...</div>;
  }

  if (!job) {
    return <div className="container mx-auto px-4 py-12 text-center">Job not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-12 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-4 text-crimson-700">{job.title}</h1>
          <p className="text-xl text-crimson-600 mb-6">{job.company?.companyName}</p>

          <div className="bg-white p-6 rounded-lg shadow-lg mb-6 border-l-4 border-crimson-600">
            <h2 className="text-2xl font-bold mb-4 text-crimson-700">Job Details</h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-crimson-600">Location</p>
                <p className="font-semibold text-crimson-900">{job.location}</p>
              </div>
              <div>
                <p className="text-crimson-600">Job Type</p>
                <p className="font-semibold text-crimson-900">{job.jobType}</p>
              </div>
              <div>
                <p className="text-crimson-600">Experience Level</p>
                <p className="font-semibold text-crimson-900">{job.experience}</p>
              </div>
              <div>
                <p className="text-crimson-600">Salary</p>
                <p className="font-semibold text-crimson-900">
                  {job.minSalary} - {job.maxSalary} {job.currency}
                </p>
              </div>
            </div>

            <h3 className="text-xl font-bold mb-3 text-crimson-700">Description</h3>
            <p className="text-crimson-800 mb-6">{job.description}</p>

            {job.requirements && job.requirements.length > 0 && (
              <>
                <h3 className="text-xl font-bold mb-3 text-crimson-700">Requirements</h3>
                <ul className="list-disc list-inside mb-6 text-crimson-800">
                  {job.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </>
            )}

            {job.benefits && job.benefits.length > 0 && (
              <>
                <h3 className="text-xl font-bold mb-3 text-crimson-700">Benefits</h3>
                <ul className="list-disc list-inside text-crimson-800">
                  {job.benefits.map((benefit, idx) => (
                    <li key={idx}>{benefit}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        <div>
          <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-crimson-600">
            <h2 className="text-2xl font-bold mb-4 text-crimson-700">Apply Now</h2>

            {submitted ? (
              <div className="bg-crimson-100 text-crimson-700 p-4 rounded border border-crimson-300">
                Application submitted successfully!
              </div>
            ) : (
              <form onSubmit={handleApply}>
                <div className="mb-4">
                  <label className="block text-crimson-700 font-semibold mb-2">Upload CV (PDF):</label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setCvFile(e.target.files?.[0])}
                    className="w-full px-4 py-2 border border-crimson-200 rounded-lg"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-crimson-700 font-semibold mb-2">Cover Letter (Optional):</label>
                  <textarea
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    className="w-full px-4 py-2 border border-crimson-200 rounded-lg"
                    rows="6"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-crimson-600 text-white font-semibold py-2 rounded-lg hover:bg-crimson-700 transition disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Apply Now'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailPage;
