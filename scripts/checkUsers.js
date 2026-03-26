const mongoose = require('mongoose');
require('dotenv').config();
const User = require('../models/User');

const checkUsers = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fullstack_app';
    const dbURI = mongoURI.includes('mongodb.net/') && mongoURI.includes('?')
      ? mongoURI.replace('mongodb.net/', 'mongodb.net/fullstack_app')
      : mongoURI;
    
    await mongoose.connect(dbURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    const users = await User.find({});
    
    mongoose.connection.close();
  } catch (error) {
    process.exit(1);
  }
};

checkUsers();
