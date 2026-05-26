import { createChatReply, listProjectChats } from "../services/chatService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createChat = asyncHandler(async (req, res) => {
  const chat = await createChatReply(req.user._id, req.body);
  res.status(201).json({ chat });
});

export const listChats = asyncHandler(async (req, res) => {
  const chats = await listProjectChats(req.user._id, req.params.projectId);
  res.json({ chats });
});
