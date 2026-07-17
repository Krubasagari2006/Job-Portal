// In server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // 1. cors is imported
require('dotenv').config();

const app = express();

app.use(cors()); // 2. cors is used here!
app.use(express.json());
 // To parse JSON bodies

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI) // <-- SIMPLIFIED CONNECTION
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/jobs', require('./routes/jobs'));
app.use('/api/applications', require('./routes/applications'));
app.use('/api/admin', require('./routes/admin'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`)); 

