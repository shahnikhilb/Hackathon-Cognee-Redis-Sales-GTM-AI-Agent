import type { Router } from "express";
import { z } from "zod";
import { redisService } from "../services/redisService.js";

const eventSchema = z.object({
  event_type: z.enum(["lead.created", "email.opened", "meeting.completed", "proposal.requested", "objection.logged"]),
  lead_id: z.string(),
  account_id: z.string(),
  priority: z.enum(["high", "medium", "low"]),
  payload: z.record(z.unknown()).default({})
});

export function registerEventRoutes(router: Router) {
  router.post("/events", async (req, res, next) => {
    try {
      const input = eventSchema.parse(req.body);
      const event = await redisService.createEvent(input);
      res.json({ event });
    } catch (error) {
      next(error);
    }
  });

  router.get("/workflow-queue", async (_req, res) => {
    const [high, medium, low] = await Promise.all([redisService.getQueue("high"), redisService.getQueue("medium"), redisService.getQueue("low")]);
    res.json({ high, medium, low, recentEvents: [...high, ...medium, ...low].slice(0, 10) });
  });

  router.post("/events/:id/resolve", async (req, res) => {
    const event = await redisService.markActionResolved(req.params.id);
    res.json({ event });
  });
}

