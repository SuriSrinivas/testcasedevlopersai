import Embedding from "../models/Embedding.js";

const VECTOR_SIZE = 128;

export const createEmbeddingVector = (content) => {
  const vector = Array.from({ length: VECTOR_SIZE }, () => 0);
  const tokens = content.toLowerCase().match(/[a-z0-9_]+/g) || [];

  for (const token of tokens) {
    let hash = 0;
    for (let index = 0; index < token.length; index += 1) {
      hash = (hash * 31 + token.charCodeAt(index)) % VECTOR_SIZE;
    }
    vector[hash] += 1;
  }

  const magnitude = Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0)) || 1;
  return vector.map((value) => Number((value / magnitude).toFixed(6)));
};

export const storeGenerationEmbedding = async (generation) => {
  const content = [
    generation.testingGoal,
    generation.instructions,
    generation.generatedContent
  ].join("\n");

  return Embedding.findOneAndUpdate(
    { generationId: generation._id },
    {
      projectId: generation.projectId,
      generationId: generation._id,
      embedding: createEmbeddingVector(content),
      content,
      metadata: {
        generationType: generation.generationType,
        testingGoal: generation.testingGoal,
        feedbackStatus: generation.feedback.status,
        rating: generation.feedback.rating
      }
    },
    { new: true, upsert: true }
  );
};
