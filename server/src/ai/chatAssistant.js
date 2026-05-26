import { createGroqClient } from "./groqClient.js";
import { env } from "../config/env.js";

const fallbackAnswer = ({ project, message, similarGenerations }) => `I reviewed the available context for ${project.projectName}.

Question: ${message}

Suggested next step: focus on assertions, negative paths, validation failures, and any route/model behavior surfaced by the repository analysis.

Relevant memory items found: ${similarGenerations.length}.`;

export const answerProjectQuestion = async ({ project, message, similarGenerations }) => {
  const client = createGroqClient();
  if (!client) {
    return fallbackAnswer({ project, message, similarGenerations });
  }

  const completion = await client.chat.completions.create({
    model: env.GROQ_MODEL,
    messages: [
      {
        role: "system",
        content: "You are a concise project-aware QA assistant. Explain tests, missing cases, assertions, and coverage gaps."
      },
      {
        role: "user",
        content: [
          `Project: ${project.projectName}`,
          `Repository summary: ${project.repositorySummary || "No repository summary available."}`,
          `Detected technologies: ${(project.detectedTechnologies || []).join(", ") || "Unknown"}`,
          "Similar generations:",
          similarGenerations.map((item) => item.content.slice(0, 1000)).join("\n\n") || "None",
          `User question: ${message}`
        ].join("\n\n")
      }
    ],
    temperature: 0.2,
    max_tokens: 1200
  });

  return completion.choices[0]?.message?.content || fallbackAnswer({ project, message, similarGenerations });
};
