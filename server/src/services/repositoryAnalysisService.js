import { scanZipRepository } from "../parsing/fileScanner.js";
import { detectFrameworks, detectTechnologies } from "../parsing/techDetector.js";
import { detectRoutes } from "../parsing/routeDetector.js";
import { detectModels, detectServices } from "../parsing/modelDetector.js";
import { buildArchitectureSummary, summarizeFolderStructure } from "../parsing/structureSummarizer.js";

export const analyzeZipRepository = (zipPath) => {
  const files = scanZipRepository(zipPath);
  const technologies = detectTechnologies(files);
  const frameworks = detectFrameworks(technologies);
  const routes = detectRoutes(files);
  const models = detectModels(files);
  const services = detectServices(files);
  const folderStructure = summarizeFolderStructure(files);
  const architectureSummary = buildArchitectureSummary({
    technologies,
    routes,
    models,
    services,
    folderStructure
  });

  return {
    fileCount: files.length,
    technologies,
    ...frameworks,
    routes,
    models,
    services,
    folderStructure,
    architectureSummary
  };
};
