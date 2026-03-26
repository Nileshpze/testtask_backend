const mongoose = require('mongoose');
require('dotenv').config();
const User = require('../models/User');

const seedUsers = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fullstack_app';
    const dbURI = mongoURI.includes('mongodb.net/') && mongoURI.includes('?')
      ? mongoURI.replace('mongodb.net/', 'mongodb.net/fullstack_app')
      : mongoURI;
    
    await mongoose.connect(dbURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    await User.deleteMany({});

    const user1 = new User({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    });
    await user1.save();

    const user2 = new User({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123'
    });
    await user2.save();

    mongoose.connection.close();
  } catch (error) {
    process.exit(1);
  }
};

seedUsers();
