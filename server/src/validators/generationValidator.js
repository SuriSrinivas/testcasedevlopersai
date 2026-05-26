import ApiError from "../utils/ApiError.js";

const allowedTypes = new Set(["unit", "integration", "api", "edge-case", "validation", "negative", "mixed"]);

export const validateGenerationPayload = ({ projectId, generationType, testingGoal }) => {
  const errors = [];

  if (!projectId) {
    errors.push("Project ID is required.");
  }

  if (!testingGoal || testingGoal.trim().length < 10) {
    errors.push("Testing goal must be at least 10 characters.");
  }

  if (generationType && !allowedTypes.has(generationType)) {
    errors.push("Generation type is not supported.");
  }

  if (errors.length) {
    throw new ApiError(400, "Invalid generation payload", errors);
  }
};
