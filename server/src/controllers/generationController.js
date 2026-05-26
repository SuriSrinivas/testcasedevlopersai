import {
  createTestGeneration,
  listGenerationsForProject,
  regenerateTestGeneration,
  updateGenerationFeedback
} from "../services/generationService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const generateTests = asyncHandler(async (req, res) => {
  const generation = await createTestGeneration(req.user._id, req.body);
  res.status(201).json({ generation });
});

export const listProjectGenerations = asyncHandler(async (req, res) => {
  const generations = await listGenerationsForProject(req.user._id, req.params.projectId);
  res.json({ generations });
});

export const regenerateTests = asyncHandler(async (req, res) => {
  const generation = await regenerateTestGeneration(req.user._id, req.body.generationId);
  res.json({ generation });
});

export const saveFeedback = asyncHandler(async (req, res) => {
  const generation = await updateGenerationFeedback(req.user._id, req.params.generationId, req.body);
  res.json({ generation });
});
