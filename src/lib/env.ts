/**
 * Server-side environment configuration.
 * Never import this file from Client Components ('use client').
 */

export interface EnvConfig {
  geminiApiKey: string;
  geminiEmbeddingModel: string;
  pineconeApiKey: string;
  pineconeIndexName: string;
  cohereApiKey: string;
  cohereRerankModel: string;
  groqApiKey: string;
  groqLlmModel: string;
  rerankScoreThreshold: number;
}

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}. Check .env.local or Vercel project settings.`
    );
  }
  return value;
}

export function getEnvConfig(): EnvConfig {
  const thresholdRaw = process.env.RERANK_SCORE_THRESHOLD?.trim();
  const parsedThreshold = thresholdRaw ? Number(thresholdRaw) : 0.15;

  return {
    geminiApiKey: requireEnv('GEMINI_API_KEY'),
    geminiEmbeddingModel:
      process.env.GEMINI_EMBEDDING_MODEL?.trim() || 'gemini-embedding-2',
    pineconeApiKey: requireEnv('PINECONE_API_KEY'),
    pineconeIndexName: process.env.PINECONE_INDEX_NAME?.trim() || 'mini-rag',
    cohereApiKey: requireEnv('COHERE_API_KEY'),
    cohereRerankModel:
      process.env.COHERE_RERANK_MODEL?.trim() || 'rerank-v4.0-fast',
    groqApiKey: requireEnv('GROQ_API_KEY'),
    groqLlmModel:
      process.env.GROQ_LLM_MODEL?.trim() || 'openai/gpt-oss-120b',
    rerankScoreThreshold: Number.isFinite(parsedThreshold) ? parsedThreshold : 0.15,
  };
}
