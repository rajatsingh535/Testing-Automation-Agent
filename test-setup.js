#!/usr/bin/env node

import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

console.log('🔍 Testing Setup...\n');

// Check environment variables
console.log('📋 Environment Variables:');
console.log('  PORT:', process.env.PORT || '❌ Not set');
console.log('  MONGODB_URI:', process.env.MONGODB_URI ? '✅ Set' : '❌ Not set');
console.log('  JWT_SECRET:', process.env.JWT_SECRET ? '✅ Set' : '❌ Not set');
console.log('  NEXT_PUBLIC_API_URL:', process.env.NEXT_PUBLIC_API_URL || '❌ Not set');
console.log('');

// Check Node version
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
console.log('🟢 Node.js:', nodeVersion, majorVersion >= 18 ? '✅' : '❌ Need 18+');
console.log('');

// Test MongoDB connection
console.log('🔌 Testing MongoDB connection...');

if (!process.env.MONGODB_URI) {
  console.log('❌ MONGODB_URI not set in .env file');
  console.log('');
  console.log('Quick fix options:');
  console.log('');
  console.log('Option 1 - Use MongoDB Atlas (Recommended - No installation needed):');
  console.log('  1. Visit: https://mongodb.com/cloud/atlas/register');
  console.log('  2. Create free cluster (M0)');
  console.log('  3. Create database user');
  console.log('  4. Allow network access (0.0.0.0/0)');
  console.log('  5. Get connection string');
  console.log('  6. Add to .env: MONGODB_URI=mongodb+srv://...');
  console.log('');
  console.log('Option 2 - Install MongoDB locally:');
  console.log('  brew tap mongodb/brew');
  console.log('  brew install mongodb-community@7.0');
  console.log('  brew services start mongodb-community@7.0');
  console.log('');
  console.log('See TROUBLESHOOTING.md for detailed instructions');
  process.exit(1);
}

mongoose.connect(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 5000
})
  .then(() => {
    console.log('✅ MongoDB connected successfully!');
    console.log('   URI:', process.env.MONGODB_URI.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@'));
    console.log('');
    console.log('🎉 Setup is complete! You can now run:');
    console.log('   npm run dev');
    console.log('');
    console.log('Then visit: http://localhost:3000');
    mongoose.disconnect();
    process.exit(0);
  })
  .catch(err => {
    console.log('❌ MongoDB connection failed');
    console.log('   Error:', err.message);
    console.log('');
    
    if (err.message.includes('ECONNREFUSED')) {
      console.log('💡 MongoDB is not running locally.');
      console.log('');
      console.log('Quick fixes:');
      console.log('');
      console.log('Option 1 - Start local MongoDB:');
      console.log('  brew services start mongodb-community@7.0');
      console.log('');
      console.log('Option 2 - Use MongoDB Atlas (Faster):');
      console.log('  1. Sign up at https://mongodb.com/cloud/atlas');
      console.log('  2. Create free cluster');
      console.log('  3. Get connection string');
      console.log('  4. Update .env: MONGODB_URI=mongodb+srv://...');
    } else if (err.message.includes('authentication')) {
      console.log('💡 Database authentication failed.');
      console.log('   Check your MongoDB username and password in MONGODB_URI');
    } else if (err.message.includes('timeout')) {
      console.log('💡 Connection timeout.');
      console.log('   - Check your internet connection');
      console.log('   - Verify MONGODB_URI is correct');
      console.log('   - For Atlas: check Network Access settings (allow 0.0.0.0/0)');
    }
    
    console.log('');
    console.log('See TROUBLESHOOTING.md for detailed help');
    process.exit(1);
  });
