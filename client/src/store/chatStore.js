import { create } from "zustand";
import { listChats, sendChatMessage } from "../api/chatApi";

export const useChatStore = create((set, get) => ({
  chats: [],
  isLoading: false,
  error: null,

  fetchChats: async (projectId) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await listChats(projectId);
      set({ chats: data.chats, isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || "Unable to load chat", isLoading: false });
    }
  },

  sendMessage: async ({ projectId, message }) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await sendChatMessage({ projectId, message });
      set({ chats: [...get().chats, data.chat], isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || "Unable to send message", isLoading: false });
    }
  }
}));
