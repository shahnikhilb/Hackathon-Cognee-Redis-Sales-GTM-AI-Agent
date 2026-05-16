import type { Router } from "express";
import { z } from "zod";
import { cogneeService } from "../services/cogneeService.js";

const schema = z.object({
  query: z.string().min(1).default("healthcare CIO AI document intake"),
  filters: z.record(z.string()).optional()
});

export function registerCogneeDebugRoutes(router: Router) {
  router.get("/cognee/debug-search", async (req, res, next) => {
    try {
      const query = String(req.query.query ?? "healthcare CIO AI document intake");
      const sources = await cogneeService.searchKnowledge(query);
      res.json({
        mode: process.env.USE_MOCK_COGNEE === "false" ? "real-cognee-api" : "mock-cognee-adapter",
        query,
        count: sources.length,
        sources
      });
    } catch (error) {
      next(error);
    }
  });

  router.post("/cognee/debug-search", async (req, res, next) => {
    try {
      const input = schema.parse(req.body);
      const sources = await cogneeService.searchKnowledge(input.query, input.filters ?? {});
      res.json({
        mode: process.env.USE_MOCK_COGNEE === "false" ? "real-cognee-api" : "mock-cognee-adapter",
        query: input.query,
        count: sources.length,
        sources
      });
    } catch (error) {
      next(error);
    }
  });
}

