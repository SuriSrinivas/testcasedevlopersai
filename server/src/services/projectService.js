import Project from "../models/Project.js";
import ApiError from "../utils/ApiError.js";
import { validateProjectPayload } from "../validators/projectValidator.js";
import { analyzeZipRepository } from "./repositoryAnalysisService.js";

const ensureProjectAccess = async (projectId, userId) => {
  const project = await Project.findOne({ _id: projectId, userId });
  if (!project) {
    throw new ApiError(404, "Project not found.");
  }
  return project;
};

export const createProject = async (userId, payload) => {
  validateProjectPayload(payload);

  return Project.create({
    userId,
    projectName: payload.projectName.trim(),
    repositoryUrl: payload.repositoryUrl?.trim() || ""
  });
};

export const listProjects = (userId) =>
  Project.find({ userId }).sort({ updatedAt: -1, createdAt: -1 });

export const getProjectById = (projectId, userId) => ensureProjectAccess(projectId, userId);

export const updateProjectRepositoryUpload = async (projectId, userId, file) => {
  const project = await ensureProjectAccess(projectId, userId);
  const analysis = analyzeZipRepository(file.path);

  project.uploadedRepository = {
    originalName: file.originalname,
    storedName: file.filename,
    path: file.path,
    size: file.size,
    uploadedAt: new Date()
  };
  project.detectedTechnologies = analysis.technologies;
  project.repositoryAnalysis = analysis;
  project.repositorySummary = analysis.architectureSummary;

  await project.save();
  return project;
};
