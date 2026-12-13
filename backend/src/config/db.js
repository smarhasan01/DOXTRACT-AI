const mongoose = require('mongoose');
const env = require('./env');

async function connectDatabase() {
  if (!env.mongodbUri) {
    throw new Error('MONGODB_URI is missing in backend/.env. Set it to your MongoDB Atlas connection string.');
  }
  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    throw error;
  }
}

module.exports = { connectDatabase };
