import { updateProjectRepositoryUpload } from "../services/projectService.js";
import ApiError from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const uploadRepository = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, "Repository ZIP file is required.");
  }

  const project = await updateProjectRepositoryUpload(req.body.projectId, req.user._id, req.file);
  res.status(201).json({ project });
});

export const importGithubRepository = asyncHandler(async (_req, res) => {
  res.status(501).json({
    message: "GitHub repository import is planned for a later phase."
  });
});
