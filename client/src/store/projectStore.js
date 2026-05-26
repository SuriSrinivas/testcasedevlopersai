import { create } from "zustand";
import { createProject, getProject, listProjects } from "../api/projectApi";
import { uploadRepository } from "../api/repositoryApi";

export const useProjectStore = create((set, get) => ({
  projects: [],
  activeProject: null,
  isLoading: false,
  error: null,

  fetchProjects: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await listProjects();
      set({ projects: data.projects, isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || "Unable to load projects", isLoading: false });
    }
  },

  createProject: async (payload) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await createProject(payload);
      set({ projects: [data.project, ...get().projects], isLoading: false });
      return data.project;
    } catch (error) {
      const message = error.response?.data?.message || "Unable to create project";
      set({ error: message, isLoading: false });
      throw new Error(message);
    }
  },

  fetchProject: async (projectId) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await getProject(projectId);
      set({ activeProject: data.project, isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || "Unable to load project", isLoading: false });
    }
  },

  uploadRepository: async ({ projectId, file }) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await uploadRepository({ projectId, file });
      set({
        activeProject: data.project,
        projects: get().projects.map((project) =>
          project._id === data.project._id ? data.project : project
        ),
        isLoading: false
      });
      return data.project;
    } catch (error) {
      const message = error.response?.data?.message || "Unable to upload repository";
      set({ error: message, isLoading: false });
      throw new Error(message);
    }
  }
}));
