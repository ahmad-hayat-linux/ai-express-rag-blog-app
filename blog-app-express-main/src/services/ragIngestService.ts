import index from '../config/pinecone.js';
import type { IngestPostData } from '../types.js';
import { chunkText, generateEmbedding } from './embeddingService.js';

export const ingestPost = async (post: IngestPostData): Promise<void> => {
  console.log('=== ingestPost start ===');
  console.log('post.content length:', post.content.length);

  if (post.content.trim().length === 0) {
    console.warn(`Post ${post.id} has no content — skipping RAG ingestion`);
    return;
  }

  const chunks = chunkText(post.content);
  console.log('Chunks:', chunks.length);

  if (chunks.length === 0) {
    console.warn(`Post ${post.id} produced no chunks — skipping`);
    return;
  }

  const records = await Promise.all(
    chunks.map(async (chunk, i) => {
      const embedding = await generateEmbedding(chunk, 'search_document');
      return {
        id: `post-${post.id}-chunk-${i}`,
        values: embedding,
        metadata: {
          postId: String(post.id),
          title: post.title,
          text: chunk
        },
      };
    })
  );

  console.log('Vectors count:', records.length);

  await index.upsert({ records });

  console.log('=== ingestPost done ===');
};

export const deletePostVectors = async (postId: string): Promise<void> => {
  await index.deleteMany({ filter: { postId } });
};
