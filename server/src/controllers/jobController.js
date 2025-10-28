const Job = require('../models/Job');

// Create job (user required)
exports.createJob = async (req, res) => {
  try {
    const userId = req.user.id;
    const payload = { ...req.body, userId };
    const job = await Job.create(payload);
    return res.status(201).json(job);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// Get jobs for the authenticated user
exports.getJobs = async (req, res) => {
  try {
    const userId = req.user.id;
    const jobs = await Job.find({ userId }).sort({ createdAt: -1 });
    return res.json(jobs);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// Update job (only if belongs to user)
exports.updateJob = async (req, res) => {
  try {
    const userId = req.user.id;
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, userId },
      req.body,
      { new: true }
    );
    if (!job) return res.status(404).json({ error: 'Job not found or not authorized' });
    return res.json(job);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// Delete job (only if belongs to user)
exports.deleteJob = async (req, res) => {
  try {
    const userId = req.user.id;
    const job = await Job.findOneAndDelete({ _id: req.params.id, userId });
    if (!job) return res.status(404).json({ error: 'Job not found or not authorized' });
    return res.json({ message: 'Job deleted' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
