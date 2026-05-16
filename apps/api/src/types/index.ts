export type Priority = "high" | "medium" | "low";

export type EventType =
  | "lead.created"
  | "email.opened"
  | "meeting.completed"
  | "proposal.requested"
  | "objection.logged";

export type Temperature = "Hot" | "Warm" | "Nurture" | "Low Priority";

export interface Account {
  id: string;
  name: string;
  industry: string;
  region: string;
  size: string;
  notes: string;
  capabilities: string[];
}

export interface Lead {
  id: string;
  accountId: string;
  contactName: string;
  buyerRole: string;
  painPoint: string;
  capabilityInterest: string;
  score: number;
  temperature: Temperature;
  lastInteraction: string;
  objections: string[];
}

export interface ConversationNote {
  id: string;
  accountId: string;
  title: string;
  summary: string;
  painPoints: string[];
  nextAction: string;
  tags: string[];
}

export interface ProposalSummary {
  id: string;
  title: string;
  industry: string;
  region: string;
  useCase: string;
  scope: string[];
  timeline: string;
  successCriteria: string[];
  tags: string[];
}

export interface EmailTemplate {
  id: string;
  title: string;
  capability: string;
  subject: string;
  body: string;
  tags: string[];
}

export interface ObjectionResponse {
  id: string;
  objection: string;
  capability: string;
  response: string;
  followUpQuestion: string;
  nextAction: string;
  tags: string[];
}

export interface Battlecard {
  id: string;
  title: string;
  capability: string;
  bestFitBuyer: string[];
  pain: string[];
  mokshaAngle: string[];
  discovery: string[];
  proofPoints: string[];
  tags: string[];
}

export interface WorkflowEvent {
  id: string;
  event_type: EventType;
  lead_id: string;
  account_id: string;
  priority: Priority;
  payload: Record<string, unknown>;
  created_at: string;
  recommended_action: string;
  resolved?: boolean;
}

export interface KnowledgeSource {
  id: string;
  type: "account" | "lead" | "conversation" | "proposal" | "email" | "objection" | "battlecard" | "markdown" | "triple";
  title: string;
  content: string;
  score: number;
  metadata: Record<string, string | number | string[]>;
}

export interface MeetingPrepInput {
  companyName: string;
  industry: string;
  region: string;
  buyerRole: string;
  painPoint: string;
  capabilityInterest: string;
}

export interface AskInput {
  question: string;
  context?: {
    leadId?: string;
    accountId?: string;
    industry?: string;
    region?: string;
    capability?: string;
  };
}

