import { Worker } from 'bullmq';

import redisConnection from '../config/redis.js';
import { RAG_QUEUE_NAME } from '../queues/ragQueue.js';
import { ingestPost } from '../services/ragIngestService.js';
import type { IngestPostData } from '../types.js';

const ragWorker = new Worker<IngestPostData>(
  RAG_QUEUE_NAME,
  async (job) => {
    console.log(`[Worker] Processing RAG Ingestion for Post ID: ${job.data.id}`);

    await ingestPost(job.data);

    console.log(`[Worker] Ingestion completed for Post ID: ${job.data.id}`);
  },
  { connection: redisConnection }
);

ragWorker.on('completed', (job) => {
  console.log(`[Worker] Job ${job.id} marked as COMPLETED.`);
});

ragWorker.on('failed', (job, err) => {
  console.error(`[Worker] Job ${job?.id} FAILED:`, err.message);
});

export default ragWorker;
