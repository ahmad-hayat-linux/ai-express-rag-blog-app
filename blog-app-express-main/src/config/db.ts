import 'dotenv/config';
import { Sequelize } from 'sequelize';

import { getErrorMessage, getRequiredEnv } from '../utils/index.js';

export const sequelize = new Sequelize(getRequiredEnv('DATABASE_URL'), {
  dialect: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: true // required for Neon serverless connections
    }
  },
  logging: false // keeps SQL query logs out of the terminal
});

export const connectDB = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log('Neon PostgreSQL Database Connected Successfully!');
  } catch (error) {
    console.error('Database connection failed:', getErrorMessage(error));
    process.exit(1);
  }
};
