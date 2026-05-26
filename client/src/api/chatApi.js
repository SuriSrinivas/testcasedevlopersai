import api from "./axios";

export const sendChatMessage = (payload) => api.post("/chat", payload);
export const listChats = (projectId) => api.get(`/chat/${projectId}`);
