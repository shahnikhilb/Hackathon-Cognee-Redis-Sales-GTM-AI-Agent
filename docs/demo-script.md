# Hackathon Demo Script

## 30-Second Pitch

Moksha GTM Copilot helps a new salesperson prepare for client meetings using company sales memory. Cognee retrieves relevant proposals, conversations, battlecards, and objection handling. Redis manages the live GTM workflow: high-priority queues, lead timelines, and next actions.

## Demo Flow

1. Open Dashboard.
   - Show total leads, hot leads, proposal requested count, and Redis workflow events.
   - Say: "Redis is tracking workflow state and next actions."

2. Open Meeting Prep.
   - Use preloaded scenario:
     - Company: NorthBridge Health Systems
     - Industry: Healthcare
     - Region: USA
     - Buyer role: CIO
     - Pain point: wants AI for document intake
     - Capability: AI document intake
   - Click Generate prep.
   - Show account brief, discovery questions, technical questions, objections, proposals, and Cognee source chips.
   - Say: "Cognee retrieved the AI intake playbook, healthcare conversation pattern, and proposal examples."

3. Open Ask Knowledgebase.
   - Ask: "I am meeting a healthcare CIO in the USA who wants AI for document intake. What should I ask?"
   - Show grounded answer and sources.

4. Open Leads.
   - Click NorthBridge lead.
   - Show lead score, temperature, objections, related proposals, and Redis event timeline.

5. Open Workflow Queue.
   - Show high-priority events.
   - Say: "Redis keeps the queue operational: proposal requested, objection logged, meeting completed."

6. Open Objection Coach.
   - Use: "Why do we need blockchain? Can this be done with a normal database?"
   - Show response:
     - Database is better for internal single-party workflows.
     - Blockchain is useful for independent parties needing a shared tamper-resistant record.
     - Ask whether trust gaps or disputes exist.

7. Open Proposal Generator.
   - Generate NorthBridge AI Document Intake proposal.
   - Show proposal sections and retrieved proposal source chips.

## Judge Talking Points

- This is not generic RAG. It is a GTM workflow app.
- Cognee is the persistent sales memory layer.
- Redis is the real-time sales workflow layer.
- The UI makes both visible through source chips and event timelines.
- Mock mode makes the demo reliable; real mode is behind clean adapters.

