import OpenAI from "openai";
import type { KnowledgeSource } from "../types/index.js";

const client =
  process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim().length > 0
    ? new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        baseURL: process.env.OPENAI_BASE_URL
      })
    : null;

function sourceBullets(sources: KnowledgeSource[]) {
  return sources.map((source) => `- ${source.id}: ${source.title} (${source.type})\n${source.content}`).join("\n\n");
}

export async function generateGroundedAnswer(params: {
  task: string;
  userInput: string;
  sources: KnowledgeSource[];
  fallback: string;
}) {
  if (!client) {
    return `${params.fallback}\n\nSources used: ${params.sources.map((source) => `${source.id}: ${source.title}`).join(", ")}`;
  }

  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    temperature: 0.2,
    messages: [
      {
        role: "system",
        content:
          "You are Moksha GTM Copilot. Answer as a practical sales enablement assistant. Ground every recommendation in the provided retrieved sales knowledge. Be concise, structured, and action-oriented."
      },
      {
        role: "user",
        content: `Task: ${params.task}\n\nUser input:\n${params.userInput}\n\nRetrieved Cognee sales memory:\n${sourceBullets(params.sources)}`
      }
    ]
  });

  return response.choices[0]?.message.content ?? params.fallback;
}

