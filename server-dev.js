import { MongoMemoryServer } from 'mongodb-memory-server';
import dotenv from 'dotenv';

dotenv.config();

console.log('🚀 Starting development server with in-memory MongoDB...\n');

// Start in-memory MongoDB
const mongod = await MongoMemoryServer.create();
const uri = mongod.getUri();

console.log('✅ In-memory MongoDB started');
console.log('📝 Note: Data will be lost when server stops');
console.log('');

// Set the MongoDB URI
process.env.MONGODB_URI = uri;

// Now import and start the server
await import('./server.js');

// Cleanup on exit
process.on('SIGINT', async () => {
  console.log('\n\n🛑 Shutting down...');
  await mongod.stop();
  process.exit(0);
});
