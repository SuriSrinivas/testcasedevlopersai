import api from "./axios";

export const createProject = (payload) => api.post("/projects", payload);
export const listProjects = () => api.get("/projects");
export const getProject = (projectId) => api.get(`/projects/${projectId}`);
