import type { Router } from "express";
import { z } from "zod";
import { cogneeService } from "../services/cogneeService.js";
import { generateGroundedAnswer } from "../services/llmService.js";

const schema = z.object({
  objectionText: z.string().min(1),
  capabilityArea: z.string().min(1)
});

export function registerObjectionRoutes(router: Router) {
  router.post("/objection", async (req, res, next) => {
    try {
      const input = schema.parse(req.body);
      const sources = await cogneeService.searchKnowledge(`${input.capabilityArea} objection ${input.objectionText}`);
      const fallback =
        /blockchain|database/i.test(input.objectionText)
          ? "Suggested response: A normal database is better for an internal single-party workflow. Blockchain is useful when independent parties need a shared, trusted, tamper-resistant record and no single party should control the source of truth.\n\nFollow-up question: Do disputes or trust gaps exist between independent parties?\n\nRecommended next action: Run a narrow architecture assessment before proposing blockchain."
          : "Suggested response: Acknowledge the concern, narrow the risk, and recommend a bounded POC with clear success criteria.\n\nFollow-up question: What condition must be true for you to feel comfortable moving forward?\n\nRecommended next action: Schedule technical validation.";
      const answer = await generateGroundedAnswer({
        task: "Generate objection response, follow-up question, related battlecard, and recommended next action.",
        userInput: JSON.stringify(input, null, 2),
        sources,
        fallback
      });
      res.json({ answer, sources });
    } catch (error) {
      next(error);
    }
  });
}

