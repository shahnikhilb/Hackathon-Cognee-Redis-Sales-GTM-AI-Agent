import fs from "node:fs";
import path from "node:path";
import {
  accounts,
  battlecards,
  cogneeTriples,
  conversations,
  emailTemplates,
  leads,
  objections,
  proposals
} from "../data/syntheticKnowledgebase.js";
import type { KnowledgeSource } from "../types/index.js";

const repoRoot = path.resolve(process.cwd(), "../..");
const defaultMarkdownPath = path.join(repoRoot, "data", "moksha_labs_sales_knowledge_base_v1.md");

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 2);
}

function scoreText(query: string, content: string): number {
  const queryTokens = tokenize(query);
  const contentText = content.toLowerCase();
  const unique = new Set(queryTokens);
  let score = 0;
  for (const token of unique) {
    if (contentText.includes(token)) score += token.length > 5 ? 3 : 1;
  }
  return score;
}

function asSource(source: Omit<KnowledgeSource, "score">, query: string): KnowledgeSource {
  return { ...source, score: scoreText(query, `${source.title}\n${source.content}`) };
}

function markdownChunks(filePath: string): KnowledgeSource[] {
  if (!fs.existsSync(filePath)) return [];
  const content = fs.readFileSync(filePath, "utf8");
  const sections = content.split(/\n(?=##\s)/g).slice(0, 40);
  return sections.map((section, index) => {
    const title = section.match(/^##\s+(.+)$/m)?.[1] ?? `Markdown section ${index + 1}`;
    return {
      id: `MD${String(index + 1).padStart(3, "0")}`,
      type: "markdown",
      title,
      content: section.slice(0, 5000),
      score: 0,
      metadata: { source: "moksha_labs_sales_knowledge_base" }
    };
  });
}

export class CogneeService {
  private mockSources: KnowledgeSource[];

  constructor() {
    this.mockSources = this.buildMockSources();
  }

  async ingestKnowledgebase(markdownFilePath: string) {
    const absolutePath = path.resolve(markdownFilePath);
    const chunks = markdownChunks(absolutePath);
    this.mockSources = [...this.buildMockSources(), ...chunks];
    return {
      mode: process.env.USE_MOCK_COGNEE !== "false" ? "mock" : "real",
      chunksIngested: chunks.length,
      markdownFilePath: absolutePath
    };
  }

  async searchKnowledge(query: string, filters: Record<string, string | undefined> = {}): Promise<KnowledgeSource[]> {
    if (process.env.USE_MOCK_COGNEE === "false") {
      return this.searchRealCognee(query, filters);
    }

    const enrichedQuery = `${query} ${Object.values(filters).filter(Boolean).join(" ")}`;
    return this.mockSources
      .map((source) => asSource(source, enrichedQuery))
      .filter((source) => source.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
  }

  async getRelatedEntities(entityId: string) {
    return cogneeTriples.filter((triple) => triple.includes(entityId));
  }

  async retrieveContextForLead(leadId: string) {
    const lead = leads.find((item) => item.id === leadId);
    if (!lead) return [];
    const account = accounts.find((item) => item.id === lead.accountId);
    return this.searchKnowledge(`${account?.name} ${account?.industry} ${lead.painPoint} ${lead.capabilityInterest}`);
  }

  async retrieveContextForUseCase(useCase: string) {
    return this.searchKnowledge(useCase);
  }

  async retrieveSimilarProposals(useCase: string, industry?: string) {
    return this.searchKnowledge(`${useCase} ${industry ?? ""} proposal scope timeline success criteria`, { industry });
  }

  private buildMockSources(): KnowledgeSource[] {
    const base: KnowledgeSource[] = [
      ...accounts.map((item) => ({
        id: item.id,
        type: "account" as const,
        title: item.name,
        content: `${item.industry} ${item.region}. ${item.notes}. Capabilities: ${item.capabilities.join(", ")}`,
        score: 0,
        metadata: { industry: item.industry, region: item.region, capabilities: item.capabilities }
      })),
      ...leads.map((item) => ({
        id: item.id,
        type: "lead" as const,
        title: `${item.contactName} - ${item.capabilityInterest}`,
        content: `${item.buyerRole}. Pain: ${item.painPoint}. Objections: ${item.objections.join(", ")}. Last interaction: ${item.lastInteraction}`,
        score: 0,
        metadata: { accountId: item.accountId, score: item.score, temperature: item.temperature }
      })),
      ...conversations.map((item) => ({
        id: item.id,
        type: "conversation" as const,
        title: item.title,
        content: `${item.summary}. Pain points: ${item.painPoints.join(", ")}. Next action: ${item.nextAction}`,
        score: 0,
        metadata: { accountId: item.accountId, tags: item.tags }
      })),
      ...proposals.map((item) => ({
        id: item.id,
        type: "proposal" as const,
        title: item.title,
        content: `${item.industry} ${item.region}. Use case: ${item.useCase}. Scope: ${item.scope.join(", ")}. Timeline: ${item.timeline}. Success: ${item.successCriteria.join(", ")}`,
        score: 0,
        metadata: { industry: item.industry, region: item.region, tags: item.tags }
      })),
      ...emailTemplates.map((item) => ({
        id: item.id,
        type: "email" as const,
        title: item.title,
        content: `${item.subject}\n${item.body}`,
        score: 0,
        metadata: { capability: item.capability, tags: item.tags }
      })),
      ...objections.map((item) => ({
        id: item.id,
        type: "objection" as const,
        title: item.objection,
        content: `${item.response}. Follow-up: ${item.followUpQuestion}. Next action: ${item.nextAction}`,
        score: 0,
        metadata: { capability: item.capability, tags: item.tags }
      })),
      ...battlecards.map((item) => ({
        id: item.id,
        type: "battlecard" as const,
        title: item.title,
        content: `${item.capability}. Buyers: ${item.bestFitBuyer.join(", ")}. Pain: ${item.pain.join(", ")}. Angle: ${item.mokshaAngle.join(", ")}. Discovery: ${item.discovery.join(", ")}`,
        score: 0,
        metadata: { capability: item.capability, tags: item.tags }
      })),
      ...cogneeTriples.map((triple, index) => ({
        id: `T${String(index + 1).padStart(3, "0")}`,
        type: "triple" as const,
        title: triple.join(" -> "),
        content: triple.join(" "),
        score: 0,
        metadata: { subject: triple[0], predicate: triple[1], object: triple[2] }
      }))
    ];

    return [...base, ...markdownChunks(defaultMarkdownPath)];
  }

  private async searchRealCognee(query: string, filters: Record<string, string | undefined>) {
    const baseUrl = process.env.COGNEE_BASE_URL;
    const apiKey = process.env.COGNEE_API_KEY;
    const projectId = process.env.COGNEE_PROJECT_ID;
    if (!baseUrl || !apiKey) {
      return this.mockSources.map((source) => asSource(source, query)).sort((a, b) => b.score - a.score).slice(0, 8);
    }

    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/api/search`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Api-Key": apiKey
      },
      body: JSON.stringify({ query, project_id: projectId, filters })
    });

    if (!response.ok) {
      throw new Error(`Cognee search failed: ${response.status}`);
    }
    const payload = (await response.json()) as { results?: Array<Record<string, unknown>> };
    return (payload.results ?? []).map((item, index) => ({
      id: String(item.id ?? `COGNEE${index + 1}`),
      type: "markdown" as const,
      title: String(item.title ?? item.source ?? "Cognee result"),
      content: String(item.content ?? item.text ?? JSON.stringify(item)),
      score: Number(item.score ?? 1),
      metadata: { source: "cognee_real" }
    }));
  }
}

export const cogneeService = new CogneeService();

