import { useEffect, useState } from 'react';
import API from '../api/axios';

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

  const fetchJobs = async () => {
    const res = await API.get('/jobs');
    setJobs(res.data);
  };

  useEffect(() => { fetchJobs(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await API.put(`/jobs/${editingId}`, form);
    } else {
      await API.post('/jobs', form);
    }
    setForm({ company: '', position: '', location: '', status: 'Applied', notes: '' });
    setEditingId(null);
    fetchJobs();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this job?')) return;
    await API.delete(`/jobs/${id}`);
    fetchJobs();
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
      <h1 className="text-3xl font-bold mb-6 text-center">Your Job Applications</h1>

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
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {editingId ? 'Update Job' : 'Add Job'}
        </button>
      </form>

      {/* Filter */}
      <div className="flex justify-center mb-4">
        {['All', 'Applied', 'Interview', 'Offer', 'Rejected'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-3 py-1 mx-1 rounded ${
              filter === status ? 'bg-blue-600 text-white' : 'bg-gray-200'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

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
              <p className="text-sm text-gray-700 italic mt-1">"{job.notes}"</p>
            )}
            <div className="mt-3">
              <button
                onClick={() => handleEdit(job)}
                className="px-2 py-1 text-sm bg-yellow-400 rounded mr-2"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(job._id)}
                className="px-2 py-1 text-sm bg-red-500 text-white rounded"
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
    </div>
  );
}
