import jwt from 'jsonwebtoken';

export const getRequiredEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

export const getErrorMessage = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

export const generateToken = (id: string, email: string): string => {
  return jwt.sign({ id, email }, getRequiredEnv('JWT_SECRET'), { expiresIn: '7d' });
};
