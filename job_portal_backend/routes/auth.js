const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   POST api/auth/register (SIMPLIFIED FOR TESTING)
// @desc    Register a user
router.post('/register', async (req, res) => {
  console.log('Register route hit!');
  const { name, email, password, role } = req.body;

  try {
    let user = await User.  findOne({ email });
    if (user) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    // Create a new user with the PLAIN TEXT password for now.
    user = new User({
      name,
      email,
      password, // NOT HASHED
      role
    });
    
    await user.save();

    // For now, just send a success message. We'll add the token later.
    res.status(200).json({ msg: 'User registered successfully (test mode)' });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/auth/login
// @desc    Authenticate user & get token
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    // Since the password is not hashed, we just compare the plain text.
    const isMatch = (password === user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    const payload = { user: { id: user.id } };
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5h' }, (err, token) => {
      if (err) throw err;
      res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});


// @route   GET api/auth
// @desc    Get logged in user
router.get('/', auth, async (req, res) => {
    try {
        res.json(req.user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;