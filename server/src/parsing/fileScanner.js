import AdmZip from "adm-zip";
import path from "path";

const ignoredSegments = new Set(["node_modules", ".git", "dist", "build", "coverage"]);
const textExtensions = new Set([".js", ".jsx", ".ts", ".tsx", ".json", ".md", ".env", ".css"]);

export const scanZipRepository = (zipPath) => {
  const zip = new AdmZip(zipPath);
  const files = [];

  for (const entry of zip.getEntries()) {
    if (entry.isDirectory) continue;

    const normalizedPath = entry.entryName.replace(/\\/g, "/");
    const segments = normalizedPath.split("/");
    if (segments.some((segment) => ignoredSegments.has(segment))) continue;

    const extension = path.extname(normalizedPath).toLowerCase();
    const canReadContent = textExtensions.has(extension);
    const content = canReadContent ? entry.getData().toString("utf8").slice(0, 20000) : "";

    files.push({
      path: normalizedPath,
      name: path.basename(normalizedPath),
      extension,
      size: entry.header.size,
      content
    });
  }

  return files;
};
