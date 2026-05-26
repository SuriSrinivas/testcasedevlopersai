import { createGroqClient } from "./groqClient.js";
import { env } from "../config/env.js";

const buildFallbackGeneration = ({ project, payload }) => `# Generated Test Plan

## Strategy
Create ${payload.generationType || "mixed"} tests for ${project.projectName} focused on: ${payload.testingGoal}.

## Suggested Coverage
- Happy-path behavior for the primary workflow.
- Validation and edge-case behavior for malformed or missing inputs.
- Negative cases for unauthorized, invalid, or failing downstream conditions.
- Mock data for API boundaries, database models, and service dependencies.

## Repository Context
${project.repositorySummary || "Repository analysis is not available yet."}

## Starter Test Cases
1. Verifies the expected success response for the main behavior.
2. Rejects invalid payloads with clear error messages.
3. Handles missing authentication or project access.
4. Covers empty states and boundary values.
5. Mocks database/service failures and asserts safe error handling.

## Notes
Set \`GROQ_API_KEY\` in the server environment to enable full AI-generated code.`;

export const generateTestsWithAI = async ({ project, payload, prompt }) => {
  const client = createGroqClient();
  if (!client) {
    return buildFallbackGeneration({ project, payload });
  }

  const completion = await client.chat.completions.create({
    model: env.GROQ_MODEL,
    messages: [
      {
        role: "system",
        content: "You generate accurate, maintainable test cases for JavaScript and TypeScript projects."
      },
      {
        role: "user",
        content: prompt
      }
    ],
    temperature: 0.2,
    max_tokens: 2500
  });

  return completion.choices[0]?.message?.content || buildFallbackGeneration({ project, payload });
};
