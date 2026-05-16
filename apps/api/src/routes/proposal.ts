import type { Router } from "express";
import { z } from "zod";
import { cogneeService } from "../services/cogneeService.js";
import { generateGroundedAnswer } from "../services/llmService.js";

const proposalSchema = z.object({
  clientName: z.string().min(1),
  industry: z.string().min(1),
  region: z.string().min(1),
  useCase: z.string().min(1),
  budgetRange: z.string().optional(),
  timeline: z.string().optional(),
  keyPainPoints: z.array(z.string()).default([]),
  requiredCapabilities: z.array(z.string()).default([])
});

export function registerProposalRoutes(router: Router) {
  router.post("/proposal", async (req, res, next) => {
    try {
      const input = proposalSchema.parse(req.body);
      const sources = await cogneeService.retrieveSimilarProposals(input.useCase, input.industry);
      const fallback = `Objective: Help ${input.clientName} solve ${input.keyPainPoints.join(", ") || input.useCase}.

Scope:
- Discovery and solution design
- Build focused ${input.useCase} POC
- Integrate required capabilities: ${input.requiredCapabilities.join(", ") || "AI, full-stack, cloud"}
- Demo and handover

Out of scope:
- Production migration beyond pilot
- Unapproved third-party integrations

Timeline: ${input.timeline || "6 to 8 weeks"}
Success criteria:
- Working demo for priority workflow
- Clear business metric and technical recommendation
- Next-step roadmap

Risks:
- Data availability
- Security review delays
- Scope creep

Commercial assumptions: ${input.budgetRange || "Fixed-scope POC to be priced after discovery"}.
Next steps: approve discovery workshop and share sample data.`;
      const answer = await generateGroundedAnswer({
        task: "Generate a proposal outline with objective, scope, out of scope, timeline, success criteria, risks, commercial assumptions, and next steps.",
        userInput: JSON.stringify(input, null, 2),
        sources,
        fallback
      });
      res.json({ proposal: answer, sources });
    } catch (error) {
      next(error);
    }
  });
}

