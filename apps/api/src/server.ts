import "dotenv/config";
import cors from "cors";
import express from "express";
import { accounts, leads } from "./data/syntheticKnowledgebase.js";
import { registerAskRoutes } from "./routes/ask.js";
import { registerCogneeDebugRoutes } from "./routes/cogneeDebug.js";
import { registerEventRoutes } from "./routes/events.js";
import { registerLeadRoutes } from "./routes/leads.js";
import { registerMeetingPrepRoutes } from "./routes/meetingPrep.js";
import { registerObjectionRoutes } from "./routes/objection.js";
import { registerProposalRoutes } from "./routes/proposal.js";
import { redisService } from "./services/redisService.js";

const app = express();
const router = express.Router();

app.use(cors({ origin: true }));
app.use(express.json({ limit: "5mb" }));

registerAskRoutes(router);
registerCogneeDebugRoutes(router);
registerMeetingPrepRoutes(router);
registerLeadRoutes(router);
registerEventRoutes(router);
registerProposalRoutes(router);
registerObjectionRoutes(router);

router.get("/health", async (_req, res) => {
  const events = await redisService.dashboardEvents();
  res.json({
    ok: true,
    app: "Moksha GTM Copilot API",
    cogneeMode: process.env.USE_MOCK_COGNEE === "false" ? "real" : "mock",
    redisMode: process.env.USE_MOCK_REDIS === "false" ? "real" : "mock",
    accounts: accounts.length,
    leads: leads.length,
    workflowEvents: events.length
  });
});

router.get("/dashboard", async (_req, res) => {
  const events = await redisService.dashboardEvents();
  res.json({
    metrics: {
      totalLeads: leads.length,
      hotLeads: leads.filter((lead) => lead.temperature === "Hot").length,
      proposalRequested: events.filter((event) => event.event_type === "proposal.requested").length + 2,
      highPriorityEvents: events.filter((event) => event.priority === "high").length
    },
    recentActivity: events,
    suggestedNextActions: events.map((event) => event.recommended_action).slice(0, 5),
    hotLeads: leads.filter((lead) => lead.temperature === "Hot")
  });
});

app.use("/api", router);

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const message = error instanceof Error ? error.message : "Unknown error";
  res.status(400).json({ error: message });
});

const port = Number(process.env.PORT ?? 4000);
await redisService.connect().catch(() => undefined);
app.listen(port, () => {
  console.log(`Moksha GTM Copilot API listening on http://127.0.0.1:${port}`);
});
