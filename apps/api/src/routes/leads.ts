import type { Router } from "express";
import { accounts, leads, proposals, conversations } from "../data/syntheticKnowledgebase.js";
import { redisService } from "../services/redisService.js";

export function registerLeadRoutes(router: Router) {
  router.get("/leads", (_req, res) => {
    res.json({
      leads: leads.map((lead) => ({
        ...lead,
        account: accounts.find((account) => account.id === lead.accountId)
      }))
    });
  });

  router.get("/leads/:id", async (req, res) => {
    const lead = leads.find((item) => item.id === req.params.id);
    if (!lead) {
      res.status(404).json({ error: "Lead not found" });
      return;
    }
    const account = accounts.find((item) => item.id === lead.accountId);
    const timeline = await redisService.getLeadTimeline(lead.id);
    const nextAction = await redisService.getNextAction(lead.id);
    res.json({
      lead,
      account,
      nextAction,
      relatedProposals: proposals.filter((proposal) => proposal.tags.some((tag) => lead.capabilityInterest.toLowerCase().includes(tag))).slice(0, 3),
      relatedConversations: conversations.filter((conversation) => conversation.accountId === lead.accountId),
      events: timeline
    });
  });
}

