const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  company: { type: String, required: true },
  position: { type: String, required: true },
  location: { type: String, default: '' },
  status: { 
    type: String, 
    enum: ['Applied', 'Interview', 'Offer', 'Rejected'], 
    default: 'Applied' 
  },
  dateApplied: { type: Date, default: Date.now },
  notes: { type: String },
  userId: { type: String, required: false } // will add auth later
}, { timestamps: true });

module.exports = mongoose.model('Job', JobSchema);
