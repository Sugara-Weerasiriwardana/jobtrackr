import { useEffect, useState } from 'react';
import API from '../api/axios';
import JobStatusPieChart from '../components/charts/JobStatusPieChart';
import JobApplicationsBarChart from '../components/charts/JobApplicationsBarChart';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    company: '',
    position: '',
    location: '',
    status: 'Applied',
    notes: '',
  });
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('All');
  const [showCharts, setShowCharts] = useState(false);

  const fetchJobs = async () => {
    try {
      const res = await API.get('/jobs');
      setJobs(res.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await API.put(`/jobs/${editingId}`, form);
      } else {
        await API.post('/jobs', form);
      }
      setForm({
        company: '',
        position: '',
        location: '',
        status: 'Applied',
        notes: '',
      });
      setEditingId(null);
      fetchJobs();
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this job?')) return;
    try {
      await API.delete(`/jobs/${id}`);
      fetchJobs();
    } catch (error) {
      console.error('Error deleting job:', error);
    }
  };

  const handleEdit = (job) => {
    setForm({
      company: job.company,
      position: job.position,
      location: job.location,
      status: job.status,
      notes: job.notes,
    });
    setEditingId(job._id);
  };

  const filteredJobs =
    filter === 'All' ? jobs : jobs.filter((j) => j.status === filter);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Your Job Applications
      </h1>

      {/* Add/Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-4 mb-6 max-w-xl mx-auto"
      >
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Company"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            placeholder="Position"
            value={form.position}
            onChange={(e) => setForm({ ...form, position: e.target.value })}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="border p-2 rounded col-span-2"
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="border p-2 rounded"
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
          </select>
          <input
            type="text"
            placeholder="Notes"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="border p-2 rounded col-span-2"
          />
        </div>
        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          {editingId ? 'Update Job' : 'Add Job'}
        </button>
      </form>

      {/* Toggle + Filters */}
      <div className="flex flex-wrap justify-center mb-6 gap-2">
        {/* Toggle Button */}
        <button
          onClick={() => setShowCharts(!showCharts)}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
        >
          {showCharts ? 'View Job List' : 'View Charts'}
        </button>

        {/* Show filters only in Job List View */}
        {!showCharts && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex gap-2 flex-wrap justify-center"
          >
            {['All', 'Applied', 'Interview', 'Offer', 'Rejected'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3 py-1 rounded ${
                  filter === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                {status}
              </button>
            ))}
          </motion.div>
        )}
      </div>

      {/* Animated Sections */}
      <AnimatePresence mode="wait">
        {!showCharts ? (
          <motion.div
            key="jobs"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {/* Job List */}
            <div className="max-w-3xl mx-auto">
              {filteredJobs.map((job) => (
                <div
                  key={job._id}
                  className={`p-4 mb-3 rounded-lg shadow bg-white border-l-4 ${
                    job.status === 'Interview'
                      ? 'border-yellow-400'
                      : job.status === 'Offer'
                      ? 'border-green-500'
                      : job.status === 'Rejected'
                      ? 'border-red-500'
                      : 'border-gray-400'
                  }`}
                >
                  <h3 className="text-lg font-semibold">{job.position}</h3>
                  <p className="text-sm text-gray-600">
                    {job.company} — {job.location || 'N/A'}
                  </p>
                  <p className="text-sm mt-1">
                    <strong>Status:</strong> {job.status}
                  </p>
                  {job.notes && (
                    <p className="text-sm text-gray-700 italic mt-1">
                      "{job.notes}"
                    </p>
                  )}
                  <div className="mt-3">
                    <button
                      onClick={() => handleEdit(job)}
                      className="px-2 py-1 text-sm bg-yellow-400 rounded mr-2 hover:bg-yellow-500"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(job._id)}
                      className="px-2 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              {filteredJobs.length === 0 && (
                <p className="text-center text-gray-500">No jobs found.</p>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="charts"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {/* Charts */}
            {jobs.length > 0 ? (
              <div className="max-w-5xl mx-auto mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <JobStatusPieChart jobs={jobs} />
                <JobApplicationsBarChart jobs={jobs} />
              </div>
            ) : (
              <p className="text-center text-gray-500">
                No job data for charts yet.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
