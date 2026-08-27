const mongoose = require('mongoose');

let isFallbackMode = false;

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 2500, // Quick fallback if MongoDB is not running locally
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    isFallbackMode = false;
  } catch (error) {
    console.warn(`⚠️ MongoDB Connection Error: ${error.message}`);
    console.warn(`⚡ Operating in High-Performance In-Memory DB Mode. All operations will persist in memory during server run!`);
    isFallbackMode = true;
  }
};

const getIsFallback = () => isFallbackMode;

module.exports = { connectDB, getIsFallback };
