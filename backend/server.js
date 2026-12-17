import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

import { connectDB, isUsingMockDb } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import jobRoutes from './routes/jobRoutes.js';
import applicationRoutes from './routes/applicationRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import { seedDatabase } from './data/seedData.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const allowedOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

// Middlewares
app.use(cors({
  origin(origin, callback) {
    // Allow non-browser requests and keep development usable when no list is configured.
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    callback(new Error('Origin is not allowed by CORS'));
  },
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize DB & seed once (handles both local server and Vercel serverless cold starts)
let initPromise = null;
const ensureInitialized = async (req, res, next) => {
  try {
    if (!initPromise) {
      initPromise = connectDB().then(() => seedDatabase());
    }
    await initPromise;
    next();
  } catch (err) {
    initPromise = null;
    next(err);
  }
};

app.use(ensureInitialized);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'CareerConnect Pakistan',
    tagline: 'Jobs for Everyone – ہر کسی کے لیے روزگار',
    database: isUsingMockDb ? 'json-fallback' : 'mongodb',
    timestamp: new Date().toISOString()
  });
});

// Serve frontend static production build locally if available; return API status on Vercel
const frontendDist = path.join(__dirname, '../frontend/dist');
if (!process.env.VERCEL && fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.json({
      status: 'online',
      service: 'CareerConnect Backend API',
      tagline: 'Jobs for Everyone – ہر کسی کے لیے روزگار',
      frontendUrl: 'https://careerconnect-kappa.vercel.app/',
      healthCheck: '/api/health'
    });
  });
}

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

const PORT = process.env.PORT || 5000;

// Start listening only when not running as a Vercel serverless function
if (!process.env.VERCEL) {
  initPromise = connectDB().then(async () => {
    await seedDatabase();
    app.listen(PORT, () => {
      console.log(`🚀 CareerConnect Backend Server running on http://localhost:${PORT}`);
    });
  });
}

export default app;
