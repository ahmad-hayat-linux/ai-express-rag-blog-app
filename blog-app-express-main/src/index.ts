import 'dotenv/config';
import cors from 'cors';
import express from 'express';

import { connectDB } from './config/db.js';
import { sequelize } from './models/index.js';
import apiRouter from './router/index.js';
import { getErrorMessage } from './utils/index.js';
import './worker/ragWorker.js';

const DEFAULT_PORT = 5000;
const PORT = Number(process.env.PORT) || DEFAULT_PORT;

const app = express();

app.use(express.json());

const allowedOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) {
      cb(null, true);
      return;
    }
    cb(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

app.use(apiRouter);

const startApp = async (): Promise<void> => {
  try {
    await connectDB();

    await sequelize.sync({ alter: true });
    console.log('✅ Database synchronized successfully!');

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to start application:', getErrorMessage(error));
    process.exit(1);
  }
};

startApp();
