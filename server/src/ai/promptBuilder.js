export const buildTestGenerationPrompt = ({ project, payload, similarGenerations = [] }) => {
  const analysis = project.repositoryAnalysis || {};
  return [
    "You are an expert QA engineer generating production-ready automated tests.",
    "Return Markdown with sections for test strategy, generated test cases, mock data, assertions, and expected outputs.",
    "",
    `Project: ${project.projectName}`,
    `Testing goal: ${payload.testingGoal}`,
    `Generation type: ${payload.generationType || "mixed"}`,
    `Detected technologies: ${(project.detectedTechnologies || []).join(", ") || "Unknown"}`,
    `Frontend framework: ${analysis.frontendFramework || "Unknown"}`,
    `Backend framework: ${analysis.backendFramework || "Unknown"}`,
    `Architecture summary: ${analysis.architectureSummary || project.repositorySummary || "No analysis available yet."}`,
    "",
    "Detected routes:",
    JSON.stringify((analysis.routes || []).slice(0, 20), null, 2),
    "",
    "Detected models:",
    JSON.stringify((analysis.models || []).slice(0, 20), null, 2),
    "",
    "Similar historical generations:",
    similarGenerations.length
      ? similarGenerations
          .map((item, index) => `#${index + 1} (${item.metadata?.generationType || "mixed"}, score ${item.score.toFixed(3)})\n${item.content.slice(0, 1200)}`)
          .join("\n\n")
      : "No similar historical generations found.",
    "",
    "User instructions:",
    payload.instructions || "No extra instructions.",
    "",
    "Code snippet:",
    payload.codeSnippet || "Use repository context only.",
    "",
    "Generate useful tests with clear filenames, framework assumptions, edge cases, negative cases, and expected outputs."
  ].join("\n");
};
