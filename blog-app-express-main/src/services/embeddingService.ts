import { CohereClient } from 'cohere-ai';
import type { Cohere } from 'cohere-ai';

import { getRequiredEnv } from '../utils/index.js';

const DEFAULT_CHUNK_SIZE = 500;
const DEFAULT_CHUNK_OVERLAP = 50;

const cohere = new CohereClient({ token: getRequiredEnv('COHERE_API_KEY') });

export const chunkText = (
  text: string,
  chunkSize: number = DEFAULT_CHUNK_SIZE,
  overlap: number = DEFAULT_CHUNK_OVERLAP,
): string[] => {
  if (!text) return [];

  const chunks: string[] = [];
  let start = 0;

  while (start < text.length) {
    const end = start + chunkSize;
    chunks.push(text.slice(start, end));
    start = end - overlap;
  }

  return chunks;
};

export const generateEmbedding = async (
  text: string,
  inputType: Cohere.EmbedInputType = 'search_document',
): Promise<number[]> => {
  const response = await cohere.embed({
    texts: [text],
    model: 'embed-english-v3.0',
    inputType,
  });

  // Cohere SDK v7+ may return embeddings grouped by type (e.g. `float`) instead of a plain array.
  const { embeddings } = response;
  const vectors = Array.isArray(embeddings) ? embeddings : embeddings.float;
  const embedding = vectors?.[0];

  if (!embedding) {
    throw new Error('Cohere returned no embedding');
  }

  return embedding;
};
