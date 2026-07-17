// routes/applications.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Application = require('../models/Application');
const Job = require('../models/Job');


router.post('/', auth, async (req, res) => {
  console.log('POST /api/applications hit');
  console.log(req.body);

  try { 
    if (req.user.role !== 'jobseeker') {
      return res.status(403).json({ msg: 'Only jobseekers can apply' });
    }

    const { jobId, resume } = req.body;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({ msg: 'Job not found' });
    }

    const newApplication = new Application({
      jobId,
      userId: req.user._id,
      resume
    });

    const application = await newApplication.save();

    job.applicants.push(req.user._id);
    await job.save();

    res.json(application);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;