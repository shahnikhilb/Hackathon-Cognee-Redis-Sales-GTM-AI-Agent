export type Priority = "high" | "medium" | "low";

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
  temperature: "Hot" | "Warm" | "Nurture" | "Low Priority";
  lastInteraction: string;
  objections: string[];
  account?: Account;
}

export interface KnowledgeSource {
  id: string;
  type: string;
  title: string;
  content: string;
  score: number;
}

export interface WorkflowEvent {
  id: string;
  event_type: string;
  lead_id: string;
  account_id: string;
  priority: Priority;
  payload: Record<string, unknown>;
  created_at: string;
  recommended_action: string;
  resolved?: boolean;
}

