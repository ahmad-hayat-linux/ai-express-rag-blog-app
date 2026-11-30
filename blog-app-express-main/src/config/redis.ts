import { Redis } from 'ioredis';

const DEFAULT_REDIS_PORT = 6379;

const createRedisConnection = (): Redis => {
  if (process.env.REDIS_URL) {
    // Connection string for Upstash or cloud Redis
    return new Redis(process.env.REDIS_URL, {
      maxRetriesPerRequest: null, // BullMQ requirement
      tls: {
        rejectUnauthorized: false, // Upstash SSL requirement
      },
    });
  }

  // Fallback for the local environment
  return new Redis({
    host: process.env.REDIS_HOST || '127.0.0.1',
    port: Number(process.env.REDIS_PORT) || DEFAULT_REDIS_PORT,
    maxRetriesPerRequest: null,
  });
};

const redisConnection = createRedisConnection();

redisConnection.on('connect', () => {
  console.log('Connected to Redis server successfully.');
});

redisConnection.on('error', (err: Error) => {
  console.error('Redis connection error:', err);
});

export default redisConnection;
