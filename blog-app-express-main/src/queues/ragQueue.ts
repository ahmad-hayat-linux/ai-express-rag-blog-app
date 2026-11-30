import { Queue } from 'bullmq';

import redisConnection from '../config/redis.js';
import type { IngestPostData } from '../types.js';

export const RAG_QUEUE_NAME = 'ragIngestionQueue';

const MAX_ATTEMPTS = 3;
const RETRY_BASE_DELAY_MS = 5000;

const ragQueue = new Queue<IngestPostData>(RAG_QUEUE_NAME, {
  connection: redisConnection,
});

export const addIngestJob = async (postData: IngestPostData): Promise<void> => {
  await ragQueue.add(
    'ingest-post-job',
    {
      id: postData.id,
      title: postData.title,
      content: postData.content,
    },
    {
      attempts: MAX_ATTEMPTS,
      backoff: {
        type: 'exponential',
        delay: RETRY_BASE_DELAY_MS,
      },
      removeOnComplete: true,
    }
  );
  console.log(`[Queue] Job queued for Post ID: ${postData.id}`);
};
