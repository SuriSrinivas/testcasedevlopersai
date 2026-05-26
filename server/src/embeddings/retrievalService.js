import Embedding from "../models/Embedding.js";
import { createEmbeddingVector } from "./embeddingService.js";

const cosineSimilarity = (left, right) =>
  left.reduce((sum, value, index) => sum + value * (right[index] || 0), 0);

export const retrieveSimilarGenerations = async ({ projectId, query, limit = 3 }) => {
  const queryVector = createEmbeddingVector(query);
  const embeddings = await Embedding.find({ projectId }).limit(100).sort({ updatedAt: -1 });

  return embeddings
    .map((embedding) => ({
      content: embedding.content,
      metadata: embedding.metadata,
      score: cosineSimilarity(queryVector, embedding.embedding)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
};
