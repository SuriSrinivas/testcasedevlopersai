import api from "./axios";

export const generateTests = (payload) => api.post("/generate/tests", payload);
export const regenerateTests = (generationId) => api.post("/generate/regenerate", { generationId });
export const listGenerations = (projectId) => api.get(`/generate/projects/${projectId}`);
export const saveGenerationFeedback = (generationId, payload) => api.patch(`/generate/${generationId}/feedback`, payload);
