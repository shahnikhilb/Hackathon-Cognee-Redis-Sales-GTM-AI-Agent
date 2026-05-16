import type { Router } from "express";
import { z } from "zod";
import { conversations, proposals } from "../data/syntheticKnowledgebase.js";
import { cogneeService } from "../services/cogneeService.js";
import { getMeetingPrepFallback } from "../services/recommendationService.js";

const schema = z.object({
  companyName: z.string().min(1),
  industry: z.string().min(1),
  region: z.string().min(1),
  buyerRole: z.string().min(1),
  painPoint: z.string().min(1),
  capabilityInterest: z.string().min(1)
});

export function registerMeetingPrepRoutes(router: Router) {
  router.post("/meeting-prep", async (req, res, next) => {
    try {
      const input = schema.parse(req.body);
      const query = `${input.industry} ${input.region} ${input.buyerRole} ${input.painPoint} ${input.capabilityInterest}`;
      const sources = await cogneeService.searchKnowledge(query, {
        industry: input.industry,
        region: input.region,
        capability: input.capabilityInterest
      });
      const fallback = getMeetingPrepFallback(input);
      const similarConversations = sources
        .filter((source) => source.type === "conversation")
        .slice(0, 3)
        .map((source) => ({ id: source.id, title: source.title, summary: source.content }));
      const relevantProposals = sources
        .filter((source) => source.type === "proposal")
        .slice(0, 3)
        .map((source) => ({ id: source.id, title: source.title, summary: source.content }));

      res.json({
        accountBrief: fallback.accountBrief,
        likelyBusinessPain: fallback.discoveryQuestions.slice(0, 2).join(" "),
        relevantCapabilities: [input.capabilityInterest, "Discovery workshop", "POC delivery", "Cloud integration"],
        discoveryQuestions: fallback.discoveryQuestions,
        technicalQuestions: fallback.technicalQuestions,
        similarConversations:
          similarConversations.length > 0
            ? similarConversations
            : conversations.slice(0, 2).map((item) => ({ id: item.id, title: item.title, summary: item.summary })),
        relevantProposals:
          relevantProposals.length > 0
            ? relevantProposals
            : proposals.slice(0, 2).map((item) => ({ id: item.id, title: item.title, summary: item.scope.join(", ") })),
        likelyObjections: fallback.likelyObjections,
        recommendedNextAction: fallback.recommendedNextAction,
        suggestedMeetingAgenda: [
          "Confirm trigger and desired business outcome.",
          "Map current workflow and bottlenecks.",
          "Validate data, systems, compliance, and integration constraints.",
          "Discuss POC scope and success metric.",
          "Agree next technical workshop or sample-data request."
        ],
        sources
      });
    } catch (error) {
      next(error);
    }
  });
}

