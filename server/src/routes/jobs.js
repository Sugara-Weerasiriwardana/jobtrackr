const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes below require authentication
router.use(authMiddleware);

// public for now; later protect with auth middleware
router.post('/', jobController.createJob);     // POST /api/jobs
router.get('/', jobController.getJobs);        // GET /api/jobs
router.put('/:id', jobController.updateJob);   // PUT /api/jobs/:id
router.delete('/:id', jobController.deleteJob);// DELETE /api/jobs/:id

module.exports = router;
