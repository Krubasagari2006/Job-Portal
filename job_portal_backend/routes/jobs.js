/*const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Job = require('../models/Job');
const Application = require('../models/Application');
const User = require('../models/User');

// @route   GET api/jobs
// @desc    Get all jobs
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().populate('postedBy', 'name').sort({ postedDate: -1 });
    res.json(jobs);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/jobs/:id
// @desc    Get job by ID
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('postedBy', 'name');
    if (!job) return res.status(404).json({ msg: 'Job not found' });
    res.json(job);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/jobs
// @desc    Post a new job (Employer only)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'employer') {
    return res.status(403).json({ msg: 'Not authorized' });
  }
  const { title, company, location, type, salary, description, requirements } = req.body;
  try {
    const newJob = new Job({
      title, company, location, type, salary, description, requirements,
      postedBy: req.user.id
    });
    const job = await newJob.save();
    res.json(job);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/jobs/apply/:id
// @desc    Apply for a job (Job Seeker only)
router.post('/apply/:id', auth, async (req, res) => {
    if (req.user.role !== 'jobseeker') {
        return res.status(403).json({ msg: 'Not authorized' });
    }
    const { resume } = req.body;
    try {
        const job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ msg: 'Job not found' });

        // Check if already applied
        const existingApplication = await Application.findOne({ jobId: req.params.id, userId: req.user.id });
        if (existingApplication) {
            return res.status(400).json({ msg: 'Already applied to this job' });
        }

        const newApplication = new Application({
            jobId: req.params.id,
            userId: req.user.id,
            resume
        });
        const application = await newApplication.save();

        // Add user to job's applicants list
        job.applicants.push(req.user.id);
        await job.save();

        res.json(application);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/jobs/myapplications
// @desc    Get current user's applications (Job Seeker)
router.get('/myapplications', auth, async (req, res) => {
    if (req.user.role !== 'jobseeker') {
        return res.status(403).json({ msg: 'Not authorized' });
    }
    try {
        const applications = await Application.find({ userId: req.user.id })
            .populate('jobId', 'title company location')
            .sort({ appliedDate: -1 });
        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


module.exports = router;*/

/*const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Job = require('../models/Job');

router.post('/', auth, async (req, res) => {
  console.log('POST /api/jobs hit');
  console.log(req.body);
  
  try {
    if (req.user.role !== 'employer') {
      return res.status(403).json({ msg: 'Only employers can post jobs' });
    }

    const {
      title,
      company,
      location,
      type,
      salary,
      description,
      requirements
    } = req.body;

    const newJob = new Job({
      title,
      company,
      location,
      type,
      salary,
      description,
      requirements,
      postedBy: req.user._id
    });

    const job = await newJob.save();

    res.json(job);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().populate('postedBy', 'name email');
    res.json(jobs);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;*/

// routes/jobs.js

const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Job = require('../models/Job');

// POST /api/jobs
router.post('/', auth, async (req, res) => {
  console.log('POST /api/jobs hit');
  console.log('BODY:', req.body);

  try {
    console.log('REQ USER:', req.user);

    // Check if user exists
    if (!req.user) {
      return res.status(401).json({
        msg: 'User not authenticated'
      });
    }

    // Check if user is employer
    if (req.user.role !== 'employer') {
      return res.status(403).json({
        msg: 'Only employers can post jobs'
      });
    }

    const newJob = new Job({
      title: req.body.title,
      company: req.body.company,
      location: req.body.location,
      type: req.body.type,
      salary: req.body.salary,
      description: req.body.description,
      requirements: req.body.requirements || [],
      postedBy: req.user._id
    });

    console.log('NEW JOB:', newJob);

    const savedJob = await newJob.save();

    console.log('SAVED JOB:', savedJob);

    res.status(201).json(savedJob);
  } catch (err) {
    console.error('SAVE ERROR:', err);

    res.status(500).json({
      msg: 'Error saving job',
      error: err.message
    });
  }
});

// GET /api/jobs
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find()
      .populate('postedBy', 'name email role')
      .sort({ postedDate: -1 });

    console.log('FETCHED JOBS:', jobs);

    res.json(jobs);
  } catch (err) {
    console.error('FETCH ERROR:', err);

    res.status(500).json({
      msg: 'Error fetching jobs',
      error: err.message
    });
  }
});

// GET /api/jobs/:id
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('postedBy', 'name email role');

    if (!job) {
      return res.status(404).json({
        msg: 'Job not found'
      });
    }

    res.json(job);
  } catch (err) {
    console.error('GET SINGLE JOB ERROR:', err);

    res.status(500).json({
      msg: 'Error fetching job',
      error: err.message
    });
  }
});

module.exports = router;