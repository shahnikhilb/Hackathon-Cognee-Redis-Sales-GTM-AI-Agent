import { accounts, leads } from "../data/syntheticKnowledgebase.js";
import type { EventType, Lead, MeetingPrepInput, Priority } from "../types/index.js";

export function getLeadById(leadId: string): Lead | undefined {
  return leads.find((lead) => lead.id === leadId);
}

export function scoreToPriority(score: number): Priority {
  if (score >= 85) return "high";
  if (score >= 65) return "medium";
  return "low";
}

export function recommendActionForEvent(eventType: EventType, leadId: string, payload: Record<string, unknown> = {}): string {
  const lead = getLeadById(leadId);
  const account = lead ? accounts.find((item) => item.id === lead.accountId) : undefined;
  const company = account?.name ?? "this account";

  if (eventType === "proposal.requested") {
    return `Generate a proposal outline for ${company}, grounded in similar Cognee proposal summaries.`;
  }
  if (eventType === "objection.logged") {
    return `Coach the rep on objection "${String(payload.objection ?? "logged objection")}" and suggest a follow-up question.`;
  }
  if (eventType === "meeting.completed") {
    return `Summarize notes, update lead timeline, and recommend follow-up email for ${company}.`;
  }
  if (eventType === "email.opened") {
    return `Prioritize outreach to ${company}; generate a contextual follow-up while intent is warm.`;
  }
  return `Prepare a first-meeting brief for ${company} and generate discovery questions.`;
}

export function getMeetingPrepFallback(input: MeetingPrepInput) {
  const healthcareDoc = /health|document|intake|ocr|rag/i.test(
    `${input.industry} ${input.painPoint} ${input.capabilityInterest}`
  );
  const blockchain = /blockchain|trace|custody|smart contract/i.test(`${input.painPoint} ${input.capabilityInterest}`);

  if (healthcareDoc) {
    return {
      accountBrief: `${input.companyName} looks like a healthcare opportunity around AI-assisted document intake, referral packet triage, compliance-aware extraction, and human review.`,
      discoveryQuestions: [
        "Which document types enter the intake workflow today?",
        "What volume arrives per day or week?",
        "Where do documents originate: portal, fax, email, scans, EHR export, or patient upload?",
        "Which fields must be extracted and which require human approval?",
        "What would a successful 6-week POC prove?"
      ],
      technicalQuestions: [
        "Do you need OCR for poor-quality scans or handwritten notes?",
        "Which EHR, document management, or case management systems must integrate?",
        "Do answers require citations back to source pages?",
        "What HIPAA/compliance and audit logging constraints apply?",
        "Can you provide anonymized sample documents?"
      ],
      likelyObjections: ["AI accuracy", "HIPAA/compliance", "Poor scan quality", "Integration with EHR"],
      recommendedNextAction: "Recommend a 6-week AI Document Intake POC and ask for anonymized sample documents."
    };
  }

  if (blockchain) {
    return {
      accountBrief: `${input.companyName} appears to need traceability and trust across parties. Blockchain should be evaluated against a simpler auditable architecture.`,
      discoveryQuestions: [
        "Which independent parties need to write or trust the record?",
        "Where do disputes happen today?",
        "What events must be immutable?",
        "Who should be allowed to update each event?",
        "What production system owns the operational workflow today?"
      ],
      technicalQuestions: [
        "Would Hyperledger/private blockchain be required, or is event sourcing enough?",
        "What identity model is required for participants?",
        "How are custody events captured: mobile, API, IoT, or manual entry?",
        "What reporting and exception dashboard is needed?"
      ],
      likelyObjections: ["Blockchain may be overkill", "Partner adoption", "Integration complexity"],
      recommendedNextAction: "Run a narrow architecture assessment and proceed to POC only if a multi-party trust gap exists."
    };
  }

  return {
    accountBrief: `${input.companyName} is a ${input.region} ${input.industry} opportunity for ${input.capabilityInterest}. Focus discovery on business pain, decision process, and data/system readiness.`,
    discoveryQuestions: [
      "What triggered this initiative now?",
      "What workflow is slow, costly, risky, or revenue-impacting today?",
      "Who owns budget and final approval?",
      "What would a pilot need to prove?",
      "What happens if this project is delayed?"
    ],
    technicalQuestions: [
      "Which systems and data sources are involved?",
      "What security or compliance constraints should we design around?",
      "What integrations are must-have for phase one?",
      "Where will the solution be hosted?"
    ],
    likelyObjections: ["Budget", "Timeline", "Data readiness"],
    recommendedNextAction: "Schedule a focused technical discovery workshop and define a fixed-scope POC."
  };
}

export function buildSourceLabel(id: string, title: string) {
  return `${id}: ${title}`;
}

