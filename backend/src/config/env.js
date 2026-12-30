const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const PLAN_LIMITS = {
  free: {
    maxFileSizeBytes: (Number(process.env.MAX_FILE_SIZE_FREE_MB) || 10) * 1024 * 1024,
    maxFilesPerWordToPdf: 3,
    dailyLimits: {
      word_to_pdf: 5,
      pdf_to_word: 5,
      merge_pdf: 5,
      split_pdf: 5,
      compress_pdf: 5,
      ai_summarize: 5,
      ai_chat: 5,
      ai_key_points: 5,
      ai_extract: 2,
    },
  },
  premium: {
    maxFileSizeBytes: (Number(process.env.MAX_FILE_SIZE_PREMIUM_MB) || 50) * 1024 * 1024,
    maxFilesPerWordToPdf: 15,
    dailyLimits: {
      word_to_pdf: 100,
      pdf_to_word: 100,
      merge_pdf: 100,
      split_pdf: 100,
      compress_pdf: 100,
      ai_summarize: 100,
      ai_chat: 200,
      ai_key_points: 100,
      ai_extract: 100,
    },
  },
  // Pro and Business currently share the paid processing limits; plan-specific
  // feature differentiation can be introduced without falling back to Free.
  pro: null,
  business: null,
};

PLAN_LIMITS.pro = { ...PLAN_LIMITS.premium };
PLAN_LIMITS.business = { ...PLAN_LIMITS.premium };

module.exports = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  mongodbUri: process.env.MONGODB_URI || '',
  jwtSecret: process.env.JWT_SECRET || 'dev-only-insecure-secret-change-in-prod',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  geminiApiKey: process.env.GEMINI_API_KEY || '',
  geminiModel: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
  storageDriver: process.env.STORAGE_DRIVER || 'local',
  supabaseUrl: process.env.SUPABASE_URL || '',
  supabaseSecretKey: process.env.SUPABASE_SECRET_KEY || '',
  supabaseBucket: process.env.SUPABASE_BUCKET || 'doxtract-files',
  privateStorageDir: path.resolve(process.cwd(), process.env.PRIVATE_STORAGE_DIR || './private_storage'),
  tempUploadDir: path.resolve(process.cwd(), process.env.TEMP_UPLOAD_DIR || './tmp_uploads'),
  libreOfficePath: process.env.LIBREOFFICE_PATH || 'soffice',
  ghostscriptPath: process.env.GHOSTSCRIPT_PATH || 'gs',
  qpdfPath: process.env.QPDF_PATH || 'qpdf',
  PLAN_LIMITS,
};
