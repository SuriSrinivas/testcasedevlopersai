import validator from "validator";
import ApiError from "../utils/ApiError.js";

export const validateProjectPayload = ({ projectName, repositoryUrl }) => {
  const errors = [];

  if (!projectName || projectName.trim().length < 2) {
    errors.push("Project name must be at least 2 characters.");
  }

  if (repositoryUrl && !validator.isURL(repositoryUrl, { require_protocol: true })) {
    errors.push("Repository URL must include a valid protocol.");
  }

  if (errors.length) {
    throw new ApiError(400, "Invalid project payload", errors);
  }
};
