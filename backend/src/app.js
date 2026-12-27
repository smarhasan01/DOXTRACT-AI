const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const env = require('./config/env');
const { errorHandler } = require('./utils/errors');
const { authenticate } = require('./middleware/auth');
const toolsController = require('./controllers/toolsController');
const { isBinaryAvailable } = require('./services/conversion/conversionService');

const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const documentsRoutes = require('./routes/documentsRoutes');
const toolsRoutes = require('./routes/toolsRoutes');
const aiRoutes = require('./routes/aiRoutes');
const accountRoutes = require('./routes/accountRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

app.use(helmet());
const DEFAULT_PROD_ORIGINS = [
  'https://doxtractai.vercel.app',
  'https://frontend-hasan-93a4.vercel.app',
];

const allowedOrigins = Array.from(
  new Set([
    ...DEFAULT_PROD_ORIGINS,
    ...env.frontendUrl
      .split(',')
      .map((o) => o.trim().replace(/\/+$/, ''))
      .filter(Boolean),
  ])
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));

if (env.nodeEnv !== 'test') {
  app.use(morgan('dev'));
}

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: { code: 'RATE_LIMITED', message: 'Too many requests, please try again later.' },
  },
});

app.use('/api', apiLimiter);

app.get('/api/health', async (req, res) => {
  const [libreoffice, ghostscript] = await Promise.all([
    isBinaryAvailable(env.libreOfficePath),
    isBinaryAvailable(env.ghostscriptPath),
  ]);
  res.status(200).json({
    success: true,
    data: {
      service: 'doxtract-ai-backend',
      status: 'ok',
      capabilities: { libreoffice, ghostscript },
      timestamp: new Date().toISOString(),
    },
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/documents', documentsRoutes);
app.use('/api/tools', toolsRoutes);
app.get('/api/jobs/:id', authenticate, toolsController.getJobStatus);
app.get('/api/files/:id/download', authenticate, toolsController.downloadProcessedFile);
app.use('/api/ai', aiRoutes);
app.use('/api', accountRoutes);
app.use('/api/admin', adminRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: 'API endpoint not found.' },
  });
});

app.use(errorHandler);

module.exports = app;
