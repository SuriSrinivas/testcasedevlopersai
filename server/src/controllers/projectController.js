import {
  createProject,
  getProjectById,
  listProjects
} from "../services/projectService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const create = asyncHandler(async (req, res) => {
  const project = await createProject(req.user._id, req.body);
  res.status(201).json({ project });
});

export const index = asyncHandler(async (req, res) => {
  const projects = await listProjects(req.user._id);
  res.json({ projects });
});

export const show = asyncHandler(async (req, res) => {
  const project = await getProjectById(req.params.id, req.user._id);
  res.json({ project });
});
