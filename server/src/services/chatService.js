import Chat from "../models/Chat.js";
import ApiError from "../utils/ApiError.js";
import { answerProjectQuestion } from "../ai/chatAssistant.js";
import { retrieveSimilarGenerations } from "../embeddings/retrievalService.js";
import { getProjectById } from "./projectService.js";

export const createChatReply = async (userId, { projectId, message }) => {
  if (!projectId || !message || message.trim().length < 3) {
    throw new ApiError(400, "Project ID and message are required.");
  }

  const project = await getProjectById(projectId, userId);
  const similarGenerations = await retrieveSimilarGenerations({
    projectId,
    query: message,
    limit: 4
  });
  const assistantMessage = await answerProjectQuestion({
    project,
    message: message.trim(),
    similarGenerations
  });

  return Chat.create({
    projectId,
    userId,
    userMessage: message.trim(),
    assistantMessage
  });
};

export const listProjectChats = async (userId, projectId) => {
  await getProjectById(projectId, userId);
  return Chat.find({ projectId, userId }).sort({ createdAt: 1 }).limit(100);
};
