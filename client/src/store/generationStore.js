import { create } from "zustand";
import { generateTests, listGenerations, regenerateTests, saveGenerationFeedback } from "../api/generationApi";

export const useGenerationStore = create((set, get) => ({
  generations: [],
  activeGeneration: null,
  isLoading: false,
  error: null,

  fetchGenerations: async (projectId) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await listGenerations(projectId);
      set({ generations: data.generations, activeGeneration: data.generations[0] || null, isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || "Unable to load generations", isLoading: false });
    }
  },

  generate: async (payload) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await generateTests(payload);
      set({ generations: [data.generation, ...get().generations], activeGeneration: data.generation, isLoading: false });
      return data.generation;
    } catch (error) {
      const message = error.response?.data?.message || "Unable to generate tests";
      set({ error: message, isLoading: false });
      throw new Error(message);
    }
  },

  regenerate: async (generationId) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await regenerateTests(generationId);
      set({
        activeGeneration: data.generation,
        generations: get().generations.map((generation) =>
          generation._id === data.generation._id ? data.generation : generation
        ),
        isLoading: false
      });
    } catch (error) {
      set({ error: error.response?.data?.message || "Unable to regenerate tests", isLoading: false });
    }
  },

  saveFeedback: async (generationId, feedback) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await saveGenerationFeedback(generationId, feedback);
      set({
        activeGeneration: data.generation,
        generations: get().generations.map((generation) =>
          generation._id === data.generation._id ? data.generation : generation
        ),
        isLoading: false
      });
    } catch (error) {
      set({ error: error.response?.data?.message || "Unable to save feedback", isLoading: false });
    }
  },

  setActiveGeneration: (generation) => set({ activeGeneration: generation })
}));
