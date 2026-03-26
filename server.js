const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));
app.use(express.json());

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fullstack_app';
const dbURI = mongoURI.includes('mongodb.net/') && mongoURI.includes('?')
  ? mongoURI.replace('mongodb.net/', 'mongodb.net/fullstack_app')
  : mongoURI;

mongoose.connect(dbURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {});
}

module.exports = app;
