import api from "./axios";

export const copyMarkdownExport = async (projectId) => {
  const { data } = await api.get(`/export/markdown/${projectId}`, { responseType: "text" });
  await navigator.clipboard.writeText(data);
};

export const downloadExport = async (format, projectId) => {
  const responseType = format === "pdf" ? "blob" : "text";
  const { data } = await api.get(`/export/${format}/${projectId}`, { responseType });
  const blob = data instanceof Blob ? data : new Blob([data], { type: format === "json" ? "application/json" : "text/markdown" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `project-${projectId}.${format === "markdown" ? "md" : format}`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
};
