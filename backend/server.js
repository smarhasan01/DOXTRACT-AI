const env = require('./src/config/env');
const { connectDatabase } = require('./src/config/db');
const { ensureStorageDirs } = require('./src/services/storage/storageService');
const app = require('./src/app');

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
