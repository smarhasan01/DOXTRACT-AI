const env = require('./config/env');
const { connectDatabase } = require('./config/db');
const { ensureStorageDirs } = require('./services/storage/storageService');
const app = require('./app');

async function startServer() {
  ensureStorageDirs();
  await connectDatabase();

  app.listen(env.port, () => {
    console.log(`Doxtract AI backend running on http://localhost:${env.port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
