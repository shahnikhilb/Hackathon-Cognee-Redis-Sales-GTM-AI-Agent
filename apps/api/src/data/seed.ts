import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sampleEvents } from "./syntheticKnowledgebase.js";
import { cogneeService } from "../services/cogneeService.js";
import { redisService } from "../services/redisService.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const knowledgePath = path.resolve(__dirname, "../../../../data/moksha_labs_sales_knowledge_base_v1.md");

const ingestResult = await cogneeService.ingestKnowledgebase(knowledgePath);
for (const event of sampleEvents) {
  await redisService.createEvent(event);
}

console.log(JSON.stringify({ ingestResult, seededEvents: sampleEvents.length }, null, 2));

