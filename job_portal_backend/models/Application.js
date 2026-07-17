const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'job', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true },
  resume: { type: String, required: true },
  appliedDate: { type: Date, default: Date.now },
  status: { type: String, enum: ['pending', 'reviewed', 'accepted', 'rejected'], default: 'pending' }
});

module.exports = mongoose.model('application', ApplicationSchema);