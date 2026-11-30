import { CohereClient } from 'cohere-ai';

import index from '../config/pinecone.js';
import type { ChatInput, RagAnswer } from '../types.js';
import { getRequiredEnv } from '../utils/index.js';
import { generateEmbedding } from './embeddingService.js';

const cohere = new CohereClient({ token: getRequiredEnv('COHERE_API_KEY') });

const CHAT_MODEL = 'command-r-plus-08-2024';
const TOP_K = 4;

const GREETING_RE =
  /^\s*(hi|hello|hey|salam|assalam[\s-]?o[\s-]?alaikum|aoa|good\s(morning|afternoon|evening)|how are you|thanks|thank you|shukriya)[\s!.?]*$/i;

const PREAMBLE = `You are the assistant for a blog app.
- If the user greets you or makes small talk (hi, hello, salam, thanks), reply with a short friendly greeting and say you can answer questions about the blog posts. Do not use the documents for this.
- For questions, answer using ONLY the provided documents. Keep answers short (2-4 sentences).
- If the documents only partly answer the question, share what they say and mention what is missing.
- If the documents contain nothing relevant, say you couldn't find it in the blog posts and ask the user to rephrase or add specific keywords.
- Never make up facts that are not in the documents.
- Reply in the same language the user writes in.`;

// Greetings skip retrieval so small talk doesn't pull in unrelated post content.
const buildChatInput = async (question: string): Promise<ChatInput> => {
  if (GREETING_RE.test(question)) {
    return { message: `Question: ${question}` };
  }

  const questionEmbedding = await generateEmbedding(question, 'search_query');
  const results = await index.query({
    vector: questionEmbedding,
    topK: TOP_K,
    includeMetadata: true,
  });

  const context = results.matches
    .map((match) => match.metadata?.text ?? '')
    .join('\n\n');

  return {
    message: `Context:\n${context}\n\nQuestion: ${question}`,
    documents: results.matches.map((match) => ({
      title: match.metadata?.title ?? '',
      snippet: match.metadata?.text ?? '',
    })),
  };
};

export const answerQuestion = async (question: string): Promise<RagAnswer> => {
  const { message, documents } = await buildChatInput(question);

  const response = await cohere.chat({
    model: CHAT_MODEL,
    message,
    preamble: PREAMBLE,
    chatHistory: [],
    documents,
  });

  return {
    answer: response.text,
  };
};

export const answerQuestionStream = async (
  question: string,
  onChunk: (text: string) => void,
): Promise<void> => {
  const { message } = await buildChatInput(question);

  const stream = await cohere.chatStream({
    model: CHAT_MODEL,
    message,
    preamble: PREAMBLE,
  });

  for await (const event of stream) {
    if (event.eventType === 'text-generation') {
      onChunk(event.text);
    }
  }
};
