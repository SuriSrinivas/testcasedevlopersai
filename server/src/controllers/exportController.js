import {
  exportProjectJson,
  exportProjectMarkdown,
  exportProjectPdf
} from "../services/exportService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const markdown = asyncHandler(async (req, res) => {
  const content = await exportProjectMarkdown(req.user._id, req.params.projectId);
  res.setHeader("Content-Type", "text/markdown");
  res.setHeader("Content-Disposition", `attachment; filename="project-${req.params.projectId}.md"`);
  res.send(content);
});

export const json = asyncHandler(async (req, res) => {
  const content = await exportProjectJson(req.user._id, req.params.projectId);
  res.json(content);
});

export const pdf = asyncHandler(async (req, res) => {
  const content = await exportProjectPdf(req.user._id, req.params.projectId);
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename="project-${req.params.projectId}.pdf"`);
  res.send(content);
});
