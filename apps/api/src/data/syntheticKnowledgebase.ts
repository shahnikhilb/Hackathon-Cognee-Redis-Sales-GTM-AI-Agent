import type {
  Account,
  Battlecard,
  ConversationNote,
  EmailTemplate,
  Lead,
  ObjectionResponse,
  ProposalSummary,
  WorkflowEvent
} from "../types/index.js";

export const accounts: Account[] = [
  {
    id: "A001",
    name: "NorthBridge Health Systems",
    industry: "Healthcare",
    region: "USA",
    size: "4,500 employees",
    notes: "Regional hospital network exploring AI document intake for referrals, claims attachments, and clinical admin paperwork.",
    capabilities: ["Generative AI", "RAG", "Document AI", "Cloud", "Compliance"]
  },
  {
    id: "A002",
    name: "MapleFin Credit Union",
    industry: "Financial Services",
    region: "Canada",
    size: "900 employees",
    notes: "Credit union looking for secure RAG assistant over policy documents and member service knowledge.",
    capabilities: ["Secure RAG", "Data Governance", "LLM Apps", "Analytics"]
  },
  {
    id: "A003",
    name: "AtlasRev",
    industry: "B2B SaaS",
    region: "USA",
    size: "320 employees",
    notes: "Revenue operations team wants a GTM knowledge assistant for sales onboarding and lead prep.",
    capabilities: ["AI Agents", "GTM AI", "CRM Integration", "Redis Workflows"]
  },
  {
    id: "A004",
    name: "GulfTrace Logistics",
    industry: "Logistics",
    region: "Middle East",
    size: "1,800 employees",
    notes: "Logistics operator considering blockchain traceability for multi-party shipment custody and exception disputes.",
    capabilities: ["Blockchain", "Hyperledger", "Mobile App", "Analytics"]
  },
  {
    id: "A005",
    name: "EduNova Learning",
    industry: "Education",
    region: "Europe",
    size: "180 employees",
    notes: "EdTech startup wants an AI-native learning MVP with mobile app, tutor assistant, and analytics.",
    capabilities: ["Full-stack", "Mobile", "GenAI", "Analytics"]
  }
];

export const leads: Lead[] = [
  {
    id: "L001",
    accountId: "A001",
    contactName: "Dr. Elaine Porter",
    buyerRole: "CIO",
    painPoint: "Manual document intake slows referral processing and creates compliance review burden.",
    capabilityInterest: "AI document intake",
    score: 94,
    temperature: "Hot",
    lastInteraction: "Asked for first meeting prep on AI intake workflow.",
    objections: ["AI accuracy", "HIPAA/compliance", "Poor scan quality"]
  },
  {
    id: "L002",
    accountId: "A002",
    contactName: "Maya Desai",
    buyerRole: "VP Member Experience",
    painPoint: "Agents spend too much time searching policy and compliance documents.",
    capabilityInterest: "Secure RAG assistant",
    score: 88,
    temperature: "Hot",
    lastInteraction: "Requested examples of knowledge assistant proposals.",
    objections: ["Data privacy", "Source citation quality"]
  },
  {
    id: "L003",
    accountId: "A003",
    contactName: "Jordan Miller",
    buyerRole: "VP Revenue Operations",
    painPoint: "New reps take too long to research accounts and learn battlecards.",
    capabilityInterest: "GTM Lead Assist",
    score: 91,
    temperature: "Hot",
    lastInteraction: "Opened sales productivity campaign email twice.",
    objections: ["CRM integration effort"]
  },
  {
    id: "L004",
    accountId: "A004",
    contactName: "Priya Raman",
    buyerRole: "COO",
    painPoint: "Shipment handoff disputes and manual reconciliation across carriers.",
    capabilityInterest: "Blockchain traceability",
    score: 76,
    temperature: "Warm",
    lastInteraction: "Asked whether blockchain is overkill.",
    objections: ["Blockchain may be overkill", "Partner adoption"]
  },
  {
    id: "L005",
    accountId: "A005",
    contactName: "Leo Schneider",
    buyerRole: "Founder",
    painPoint: "Needs investor-demo-ready AI learning MVP in 10 weeks.",
    capabilityInterest: "AI-native mobile MVP",
    score: 82,
    temperature: "Warm",
    lastInteraction: "Requested proposal outline and timeline.",
    objections: ["Budget control", "Launch timeline"]
  }
];

export const conversations: ConversationNote[] = [
  {
    id: "C001",
    accountId: "A001",
    title: "NorthBridge Health Systems CIO intake discovery",
    summary:
      "Healthcare CIO wants AI to classify referral packets, extract patient and provider fields, summarize attachments, route exceptions, and preserve human review. Needs HIPAA-aware cloud design and audit trail.",
    painPoints: ["Manual referral packet review", "Compliance risk", "Poor scan quality", "EHR integration uncertainty"],
    nextAction: "Propose 6-week AI Document Intake POC and request anonymized sample documents.",
    tags: ["healthcare", "document ai", "rag", "usa", "compliance"]
  },
  {
    id: "C002",
    accountId: "A002",
    title: "MapleFin Credit Union secure RAG assistant",
    summary:
      "Credit union wants a secure internal assistant over policies, product documents, and compliance guides. They require citations, access controls, and no model training on private data.",
    painPoints: ["Policy search time", "Compliance confidence", "Knowledge silos"],
    nextAction: "Schedule technical workshop with security and member experience teams.",
    tags: ["financial services", "secure rag", "canada", "compliance"]
  },
  {
    id: "C003",
    accountId: "A003",
    title: "AtlasRev sales onboarding copilot",
    summary:
      "Revenue operations wants new reps to prepare for leads using past proposals, call notes, email templates, and battlecards. Redis workflow queue requested for high-priority next actions.",
    painPoints: ["Rep ramp time", "Account research", "Enablement sprawl"],
    nextAction: "Send GTM Lead Assist POC with Cognee and Redis architecture.",
    tags: ["gtm", "sales", "redis", "cognee", "saas"]
  },
  {
    id: "C004",
    accountId: "A004",
    title: "GulfTrace blockchain traceability qualification",
    summary:
      "COO needs proof of custody across carriers. Moksha should explain blockchain only makes sense if multiple independent parties need shared tamper-resistant records.",
    painPoints: ["Shipment disputes", "Multi-party trust", "Exception visibility"],
    nextAction: "Run architecture assessment comparing Hyperledger with conventional event sourcing.",
    tags: ["blockchain", "hyperledger", "logistics", "middle east"]
  },
  {
    id: "C005",
    accountId: "A005",
    title: "EduNova AI learning MVP scoping",
    summary:
      "Founder needs mobile/web MVP with AI tutor, course FAQ assistant, study-plan generator, analytics, and admin console. Investor demo target is 10 weeks.",
    painPoints: ["MVP speed", "AI tutor quality", "Mobile experience"],
    nextAction: "Prepare MVP proposal with 10-week delivery plan.",
    tags: ["edtech", "mobile", "genai", "europe", "mvp"]
  }
];

export const proposals: ProposalSummary[] = [
  {
    id: "P001",
    title: "AI Document Intake POC for NorthBridge Health Systems",
    industry: "Healthcare",
    region: "USA",
    useCase: "AI document intake",
    scope: ["OCR and document classification", "Field extraction", "RAG-backed summary", "Human review queue", "Audit trail"],
    timeline: "6 weeks",
    successCriteria: ["30% reduction in manual triage time", "Citations for extracted fields", "Human reviewer approval workflow"],
    tags: ["healthcare", "document ai", "ocr", "rag"]
  },
  {
    id: "P002",
    title: "Secure RAG Assistant for MapleFin",
    industry: "Financial Services",
    region: "Canada",
    useCase: "Internal policy assistant",
    scope: ["Policy ingestion", "Role-aware retrieval", "Cited answers", "Feedback loop", "Admin dashboard"],
    timeline: "8 weeks",
    successCriteria: ["80% answer acceptance in pilot", "Every answer includes source references", "Security review approved"],
    tags: ["rag", "financial services", "compliance", "assistant"]
  },
  {
    id: "P003",
    title: "GTM Lead Assist POC for AtlasRev",
    industry: "B2B SaaS",
    region: "USA",
    useCase: "Sales knowledge copilot",
    scope: ["Sales doc ingestion", "Lead brief API", "Discovery question generation", "Redis workflow queue", "CRM-ready data model"],
    timeline: "6 weeks",
    successCriteria: ["Brief generated under 10 seconds", "Rep prep time reduced by 40%", "Manager sees next-action queue"],
    tags: ["gtm", "sales", "cognee", "redis"]
  },
  {
    id: "P004",
    title: "Blockchain Traceability Architecture POC for GulfTrace",
    industry: "Logistics",
    region: "Middle East",
    useCase: "Shipment custody traceability",
    scope: ["Custody event model", "Hyperledger feasibility", "Mobile scan prototype", "Exception dashboard", "Blockchain vs database recommendation"],
    timeline: "8 weeks",
    successCriteria: ["3 shipment scenarios demonstrated", "Dispute workflow captured", "Architecture decision memo delivered"],
    tags: ["blockchain", "logistics", "hyperledger", "traceability"]
  },
  {
    id: "P005",
    title: "AI-Native Learning MVP for EduNova",
    industry: "Education",
    region: "Europe",
    useCase: "AI tutor and mobile learning app",
    scope: ["Flutter app", "Web admin", "AI tutor", "Study-plan generator", "Analytics dashboard"],
    timeline: "10 weeks",
    successCriteria: ["Investor demo ready", "Core learning workflow complete", "Tutor answers cite approved content"],
    tags: ["edtech", "mobile", "genai", "mvp"]
  }
];

export const emailTemplates: EmailTemplate[] = [
  {
    id: "E001",
    title: "AI readiness opener",
    capability: "AI",
    subject: "Practical AI workflows inside {{company}}",
    body: "Hi {{first_name}}, Moksha Labs helps teams identify practical AI workflows such as document intake, internal assistants, forecasting, and support automation. Would it be useful to compare 2 or 3 pilot ideas for {{company}}?",
    tags: ["ai", "outbound"]
  },
  {
    id: "E002",
    title: "GTM copilot opener",
    capability: "GTM AI",
    subject: "Helping reps prepare for accounts faster",
    body: "Hi {{first_name}}, new reps often lose time searching old proposals, call notes, and battlecards. Moksha Labs builds GTM AI tools that turn sales knowledge into lead briefs, discovery questions, and next actions.",
    tags: ["sales", "gtm", "ai"]
  },
  {
    id: "E003",
    title: "Blockchain traceability opener",
    capability: "Blockchain",
    subject: "Traceability POC for {{company}}",
    body: "Hi {{first_name}}, if multiple parties need to trust the same operational record, Moksha Labs can help evaluate blockchain versus a simpler auditable architecture.",
    tags: ["blockchain", "traceability"]
  },
  {
    id: "E004",
    title: "MVP build opener",
    capability: "Full-stack",
    subject: "Turning {{company}}'s product idea into an MVP",
    body: "Hi {{first_name}}, Moksha Labs helps founders and product teams move from idea to working MVP across full-stack web, mobile, AI, data, and blockchain.",
    tags: ["mvp", "full-stack"]
  },
  {
    id: "E005",
    title: "Workshop opener",
    capability: "Consulting",
    subject: "AI and emerging tech roadmap workshop",
    body: "Hi {{first_name}}, Moksha Labs runs workshops to prioritize AI, blockchain, and automation use cases, validate architecture, and define POC roadmaps.",
    tags: ["consulting", "workshop"]
  }
];

export const objections: ObjectionResponse[] = [
  {
    id: "O001",
    objection: "AI accuracy may not be good enough.",
    capability: "AI",
    response:
      "Start with a bounded POC, human review, confidence scoring, and citations. The first version should assist staff rather than fully automate high-risk decisions.",
    followUpQuestion: "Which fields or summaries would be highest risk if the AI got them wrong?",
    nextAction: "Ask for anonymized samples and define acceptance thresholds.",
    tags: ["ai", "accuracy", "compliance"]
  },
  {
    id: "O002",
    objection: "We cannot expose sensitive data to an AI model.",
    capability: "Secure RAG",
    response:
      "Use a secure architecture with access control, private retrieval, logging, and no model training on customer data. We can deploy in your approved cloud if required.",
    followUpQuestion: "What data categories are restricted and what hosting model is allowed?",
    nextAction: "Schedule security architecture review.",
    tags: ["security", "rag", "privacy"]
  },
  {
    id: "O003",
    objection: "Why do we need blockchain? Can this be a normal database?",
    capability: "Blockchain",
    response:
      "A normal database is better for internal single-party workflows. Blockchain becomes useful when independent parties need a shared, tamper-resistant source of truth and no single party should control the record.",
    followUpQuestion: "Do disputes happen between independent parties, or is this mostly internal process tracking?",
    nextAction: "Run a narrow architecture assessment before committing to blockchain.",
    tags: ["blockchain", "database", "trust"]
  },
  {
    id: "O004",
    objection: "The timeline feels aggressive.",
    capability: "Full-stack",
    response:
      "We can protect timeline by narrowing the MVP to the must-prove workflow, pushing nice-to-haves into phase two, and using weekly demos to avoid surprises.",
    followUpQuestion: "What must be shown in the demo for this to be successful?",
    nextAction: "Agree MVP scope and phase-two backlog.",
    tags: ["mvp", "timeline"]
  },
  {
    id: "O005",
    objection: "We do not have clean data.",
    capability: "Data",
    response:
      "Most AI and analytics projects start with imperfect data. The first phase can include data audit, quality checks, and a small pilot around the most trusted source.",
    followUpQuestion: "Which source does the business trust most today?",
    nextAction: "Start with data readiness audit.",
    tags: ["data", "analytics", "ai"]
  }
];

export const battlecards: Battlecard[] = [
  {
    id: "B001",
    title: "AI Document Intake",
    capability: "AI",
    bestFitBuyer: ["CIO", "Operations Director", "Compliance Lead"],
    pain: ["Manual document review", "Poor scan quality", "Compliance audit burden"],
    mokshaAngle: ["Bounded 6-week POC", "Human review workflow", "Citations and audit trail"],
    discovery: ["What document types matter?", "What volume?", "Which system receives extracted data?", "What compliance constraints apply?"],
    proofPoints: ["Document classification", "OCR", "RAG summary", "Reviewer queue"],
    tags: ["healthcare", "document ai", "ocr"]
  },
  {
    id: "B002",
    title: "Secure RAG Assistant",
    capability: "RAG",
    bestFitBuyer: ["CIO", "VP Member Experience", "Head of Support"],
    pain: ["Knowledge search time", "Policy inconsistency", "Compliance confidence"],
    mokshaAngle: ["Role-aware retrieval", "Cited answers", "Private data controls"],
    discovery: ["Which docs are authoritative?", "Who can access what?", "What answers need citations?"],
    proofPoints: ["Secure retrieval", "Feedback loop", "Admin dashboard"],
    tags: ["rag", "financial services", "assistant"]
  },
  {
    id: "B003",
    title: "Blockchain Traceability",
    capability: "Blockchain",
    bestFitBuyer: ["COO", "Supply Chain Head", "Innovation Lead"],
    pain: ["Multi-party disputes", "Custody gaps", "No trusted shared record"],
    mokshaAngle: ["Evaluate blockchain honestly", "Compare Hyperledger vs database", "Start with custody event POC"],
    discovery: ["Who writes records?", "Who disputes records?", "What must be immutable?"],
    proofPoints: ["Hyperledger", "Smart contracts", "Mobile event capture"],
    tags: ["blockchain", "logistics", "traceability"]
  },
  {
    id: "B004",
    title: "AI-Native MVP Pod",
    capability: "Full-stack",
    bestFitBuyer: ["Founder", "CTO", "Innovation Lead"],
    pain: ["Need demo fast", "No internal AI team", "Product scope uncertainty"],
    mokshaAngle: ["Discovery sprint", "Full-stack pod", "AI module and cloud deployment"],
    discovery: ["What must the MVP prove?", "What is the demo date?", "What integrations are required?"],
    proofPoints: ["React/Next.js", "Flutter/React Native", "LLM integration", "DevOps"],
    tags: ["mvp", "mobile", "genai"]
  }
];

export const cogneeTriples = [
  ["Moksha Labs", "offers", "AI Document Intake"],
  ["AI Document Intake", "fits", "Healthcare CIO"],
  ["AI Document Intake", "requires", "OCR and human review"],
  ["Secure RAG Assistant", "fits", "Financial Services"],
  ["Blockchain Traceability", "fits", "Logistics multi-party custody"],
  ["Redis", "stores", "lead workflow events"],
  ["Cognee", "retrieves", "sales knowledge and related proposals"],
  ["GTM Lead Assist", "uses", "Cognee and Redis"]
];

export const sampleEvents: WorkflowEvent[] = [
  {
    id: "EV001",
    event_type: "lead.created",
    lead_id: "L001",
    account_id: "A001",
    priority: "high",
    payload: { source: "demo" },
    created_at: "2026-05-16T18:10:00.000Z",
    recommended_action: "Generate healthcare AI document intake meeting prep before CIO call."
  },
  {
    id: "EV002",
    event_type: "proposal.requested",
    lead_id: "L005",
    account_id: "A005",
    priority: "medium",
    payload: { useCase: "AI-native learning MVP" },
    created_at: "2026-05-16T18:30:00.000Z",
    recommended_action: "Generate 10-week MVP proposal outline."
  },
  {
    id: "EV003",
    event_type: "objection.logged",
    lead_id: "L004",
    account_id: "A004",
    priority: "high",
    payload: { objection: "Blockchain may be overkill" },
    created_at: "2026-05-16T19:00:00.000Z",
    recommended_action: "Use blockchain-vs-database objection response and propose architecture assessment."
  }
];

