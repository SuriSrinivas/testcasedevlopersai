export const summarizeFolderStructure = (files) => {
  const folders = new Map();

  for (const file of files) {
    const parts = file.path.split("/");
    parts.pop();
    const folder = parts.join("/") || "/";
    folders.set(folder, (folders.get(folder) || 0) + 1);
  }

  return Array.from(folders.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(0, 120)
    .map(([folder, count]) => ({ folder, fileCount: count }));
};

export const buildArchitectureSummary = ({ technologies, routes, models, services, folderStructure }) => {
  const techText = technologies.length ? technologies.join(", ") : "No supported technologies detected";
  return [
    `Detected technologies: ${techText}.`,
    `Found ${routes.length} API route signal(s), ${models.length} model file(s), and ${services.length} service file(s).`,
    `Scanned ${folderStructure.length} folder area(s). This summary is based on static ZIP inspection.`
  ].join(" ");
};
