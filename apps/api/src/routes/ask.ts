import type { Router } from "express";
import { z } from "zod";
import { cogneeService } from "../services/cogneeService.js";
import { generateGroundedAnswer } from "../services/llmService.js";

const askSchema = z.object({
  question: z.string().min(1),
  context: z
    .object({
      leadId: z.string().optional(),
      accountId: z.string().optional(),
      industry: z.string().optional(),
      region: z.string().optional(),
      capability: z.string().optional()
    })
    .optional()
});

export function registerAskRoutes(router: Router) {
  router.post("/ask", async (req, res, next) => {
    try {
      const input = askSchema.parse(req.body);
      const filters = input.context ?? {};
      const sources = await cogneeService.searchKnowledge(input.question, {
        industry: filters.industry,
        region: filters.region,
        capability: filters.capability
      });
      const fallback =
        "Here is a grounded sales answer: review the matching proposal and conversation sources, ask discovery questions around business pain, data/system readiness, budget owner, timeline, and success criteria, then recommend the smallest credible POC.";
      const answer = await generateGroundedAnswer({
        task: "Answer sales knowledgebase question",
        userInput: input.question,
        sources,
        fallback
      });
      res.json({
        answer,
        sources,
        recommendedActions: [
          "Open the most relevant proposal summary.",
          "Generate discovery questions for the buyer persona.",
          "Log any objection as a Redis workflow event."
        ]
      });
    } catch (error) {
      next(error);
    }
  });
}

