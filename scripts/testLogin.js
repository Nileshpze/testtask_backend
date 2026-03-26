const mongoose = require('mongoose');
require('dotenv').config();
const User = require('../models/User');

const testLogin = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fullstack_app';
    const dbURI = mongoURI.includes('mongodb.net/') && mongoURI.includes('?')
      ? mongoURI.replace('mongodb.net/', 'mongodb.net/fullstack_app')
      : mongoURI;
    
    await mongoose.connect(dbURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    const email = 'test@example.com';
    const password = 'password123';
    
    const user = await User.findOne({ email });
    if (!user) {
      mongoose.connection.close();
      return;
    }
    
    const isPasswordValid = await user.comparePassword(password);
    
    mongoose.connection.close();
  } catch (error) {
    process.exit(1);
  }
};

testLogin();
