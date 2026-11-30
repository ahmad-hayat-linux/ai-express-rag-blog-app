import { Pinecone } from '@pinecone-database/pinecone';

import type { ChunkMetadata } from '../types.js';
import { getRequiredEnv } from '../utils/index.js';

const pinecone = new Pinecone({
  apiKey: getRequiredEnv('PINECONE_API_KEY'),
});

const index = pinecone.index<ChunkMetadata>({ name: getRequiredEnv('PINECONE_INDEX_NAME') });

export default index;
