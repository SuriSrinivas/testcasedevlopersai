import Generation from "../models/Generation.js";
import { buildTestGenerationPrompt } from "../ai/promptBuilder.js";
import { generateTestsWithAI } from "../ai/testGenerator.js";
import { retrieveSimilarGenerations } from "../embeddings/retrievalService.js";
import { storeGenerationEmbedding } from "../embeddings/embeddingService.js";
import ApiError from "../utils/ApiError.js";
import { validateGenerationPayload } from "../validators/generationValidator.js";
import { getProjectById } from "./projectService.js";

export const createTestGeneration = async (userId, payload) => {
  validateGenerationPayload(payload);
  const project = await getProjectById(payload.projectId, userId);
  const similarGenerations = await retrieveSimilarGenerations({
    projectId: project._id,
    query: `${payload.testingGoal}\n${payload.instructions || ""}\n${payload.codeSnippet || ""}`
  });
  const prompt = buildTestGenerationPrompt({ project, payload, similarGenerations });
  const generatedContent = await generateTestsWithAI({ project, payload, prompt });

  const generation = await Generation.create({
    projectId: project._id,
    userId,
    generationType: payload.generationType || "mixed",
    testingGoal: payload.testingGoal.trim(),
    codeSnippet: payload.codeSnippet || "",
    instructions: payload.instructions || "",
    generatedContent
  });
  await storeGenerationEmbedding(generation);
  return generation;
};

export const listGenerationsForProject = async (userId, projectId) => {
  await getProjectById(projectId, userId);
  return Generation.find({ projectId, userId }).sort({ createdAt: -1 });
};

export const regenerateTestGeneration = async (userId, generationId) => {
  const generation = await Generation.findOne({ _id: generationId, userId });
  if (!generation) {
    throw new ApiError(404, "Generation not found.");
  }

  const project = await getProjectById(generation.projectId, userId);
  const payload = {
    projectId: generation.projectId,
    generationType: generation.generationType,
    testingGoal: generation.testingGoal,
    codeSnippet: generation.codeSnippet,
    instructions: `${generation.instructions}\nRegenerate with stronger assertions and clearer edge cases.`.trim()
  };
  const similarGenerations = await retrieveSimilarGenerations({
    projectId: project._id,
    query: `${payload.testingGoal}\n${payload.instructions}\n${payload.codeSnippet}`
  });
  const prompt = buildTestGenerationPrompt({ project, payload, similarGenerations });
  const generatedContent = await generateTestsWithAI({ project, payload, prompt });

  generation.generatedContent = generatedContent;
  generation.feedback.status = "pending";
  generation.feedback.rating = 0;
  await generation.save();
  await storeGenerationEmbedding(generation);
  return generation;
};

export const updateGenerationFeedback = async (userId, generationId, feedback) => {
  const generation = await Generation.findOne({ _id: generationId, userId });
  if (!generation) {
    throw new ApiError(404, "Generation not found.");
  }

  if (feedback.status) {
    generation.feedback.status = feedback.status;
  }

  if (feedback.rating !== undefined) {
    generation.feedback.rating = feedback.rating;
    generation.qualityScore = feedback.rating;
  }

  if (feedback.comment !== undefined) {
    generation.feedback.comment = feedback.comment;
  }

  await generation.save();
  await storeGenerationEmbedding(generation);
  return generation;
};
