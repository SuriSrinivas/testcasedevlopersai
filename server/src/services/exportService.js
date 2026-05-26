import PDFDocument from "pdfkit";
import Generation from "../models/Generation.js";
import { getProjectById } from "./projectService.js";

const buildMarkdown = (project, generations) => [
  `# ${project.projectName}`,
  "",
  "## Repository Summary",
  project.repositorySummary || "No repository summary available.",
  "",
  "## Detected Technologies",
  (project.detectedTechnologies || []).map((tech) => `- ${tech}`).join("\n") || "- None detected",
  "",
  "## Generations",
  ...generations.flatMap((generation, index) => [
    "",
    `### ${index + 1}. ${generation.generationType} tests`,
    "",
    `Goal: ${generation.testingGoal}`,
    "",
    generation.generatedContent
  ])
].join("\n");

export const exportProjectMarkdown = async (userId, projectId) => {
  const project = await getProjectById(projectId, userId);
  const generations = await Generation.find({ projectId, userId }).sort({ createdAt: -1 });
  return buildMarkdown(project, generations);
};

export const exportProjectJson = async (userId, projectId) => {
  const project = await getProjectById(projectId, userId);
  const generations = await Generation.find({ projectId, userId }).sort({ createdAt: -1 });
  return { project, generations };
};

export const exportProjectPdf = async (userId, projectId) => {
  const markdown = await exportProjectMarkdown(userId, projectId);
  const document = new PDFDocument({ margin: 48 });
  const chunks = [];

  document.on("data", (chunk) => chunks.push(chunk));
  document.fontSize(11).text(markdown, { lineGap: 4 });
  document.end();

  return new Promise((resolve) => {
    document.on("end", () => resolve(Buffer.concat(chunks)));
  });
};
