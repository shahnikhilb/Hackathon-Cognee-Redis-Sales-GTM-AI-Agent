# Moksha GTM Copilot

AI-powered GTM lead-assist platform for Moksha Labs sales teams.

The app helps a sales rep prepare for first client meetings, ask better discovery questions, retrieve relevant past proposals/conversations, handle objections, and recommend next best actions.

## Architecture

```text
Next.js web app
  -> Express API
    -> Cognee service adapter
      -> mock mode: local seed data + markdown search
      -> real mode: Cognee API
    -> Redis service adapter
      -> mock mode: in-memory queues and events
      -> real mode: Redis keys and queues
    -> OpenAI-compatible LLM
      -> grounded answer generation
```

Cognee is the sales knowledge engine. It retrieves proposals, conversations, battlecards, objections, and knowledge chunks.

Redis is the workflow engine. It stores high-priority queues, lead timelines, next actions, proposal events, objection events, and lead activity.

## Folder Structure

```text
/apps/web
  Next.js, TypeScript, Tailwind UI
/apps/api
  Express API, Cognee adapter, Redis adapter, LLM service
/data
  Moksha Labs synthetic sales knowledgebase markdown
/docs
  Hackathon demo script
```

## Environment

Copy:

```powershell
Copy-Item .env.local.example .env.local
```

Example:

```env
OPENAI_API_KEY=
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=gpt-4o-mini
REDIS_URL=redis://localhost:6379
COGNEE_API_KEY=
COGNEE_PROJECT_ID=
COGNEE_BASE_URL=
USE_MOCK_COGNEE=true
USE_MOCK_REDIS=true
NEXT_PUBLIC_API_URL=http://127.0.0.1:4000
PORT=4000
```

For a reliable hackathon demo, start with:

```env
USE_MOCK_COGNEE=true
USE_MOCK_REDIS=true
```

Then switch to real integrations:

```env
USE_MOCK_COGNEE=false
USE_MOCK_REDIS=false
```

## Install And Run

This project expects Node.js and npm.

```powershell
npm install
npm run seed
npm run dev
```

Open:

- Web: `http://127.0.0.1:3000`
- API health: `http://127.0.0.1:4000/api/health`

Run separately:

```powershell
npm run dev:api
npm run dev:web
```

## API Routes

- `POST /api/ask`
- `POST /api/meeting-prep`
- `GET /api/leads`
- `GET /api/leads/:id`
- `POST /api/events`
- `GET /api/workflow-queue`
- `POST /api/proposal`
- `POST /api/objection`

## Main Screens

- Dashboard
- Meeting Prep
- Ask Knowledgebase
- Leads
- Lead Detail
- Workflow Queue
- Proposal Generator
- Objection Coach
- Settings

## Demo Scenario 1

Prompt:

```text
I am meeting a healthcare CIO in the USA who wants AI for document intake. What should I ask?
```

Expected response:

- AI document intake discovery questions
- Compliance questions
- OCR/RAG technical questions
- Similar account: NorthBridge Health Systems
- Similar proposal: AI Document Intake POC
- Objections: AI accuracy, HIPAA/compliance, poor scan quality
- Recommended next action: propose 6-week POC and ask for anonymized sample documents

## Demo Scenario 2

Prompt:

```text
Client says blockchain may be overkill. What should I say?
```

Expected response:

- Normal database is better for single-party internal workflows.
- Blockchain is useful when independent parties need a shared, trusted, tamper-resistant record.
- Ask whether disputes or trust gaps exist between independent parties.
- Recommend a narrow architecture assessment before proposing blockchain.

## How Cognee Is Used

The `cogneeService` implements:

- `ingestKnowledgebase(markdownFilePath)`
- `searchKnowledge(query, filters)`
- `getRelatedEntities(entityId)`
- `retrieveContextForLead(leadId)`
- `retrieveContextForUseCase(useCase)`
- `retrieveSimilarProposals(useCase, industry)`

Mock mode searches:

- Accounts
- Leads
- Conversation notes
- Proposal summaries
- Email templates
- Objection responses
- Battlecards
- Cognee triples
- Markdown sections from the Moksha Labs knowledgebase

Real mode is isolated behind the same adapter so you can point it to Cognee Cloud/API without touching frontend code.

### Local Cognee CLI

Cognee CLI is installed in the Python virtual environment:

```powershell
C:\.venvs\cognee-radis-hackathon\Scripts\cognee-cli.exe --help
```

Use the helper script so Cognee stores local databases inside this project instead of the Python package directory:

```powershell
.\scripts\cognee-cli.ps1 --help
.\scripts\cognee-cli.ps1 datasets list
```

The app currently runs with `USE_MOCK_COGNEE=true`, so backend retrieval goes through the same adapter interface but uses local seed data and markdown chunks. You can inspect that retrieval here:

```text
http://127.0.0.1:4000/api/cognee/debug-search?query=healthcare%20CIO%20AI%20document%20intake
```

To switch the app to real Cognee API mode, set:

```env
USE_MOCK_COGNEE=false
COGNEE_BASE_URL=<your Cognee API base URL>
COGNEE_API_KEY=<your Cognee API key>
COGNEE_PROJECT_ID=<optional project id>
```

Then restart the API. The route code does not change; only the adapter mode changes.

## How Redis Is Used

The `redisService` implements:

- `createEvent(event)`
- `pushToQueue(priority, eventId)`
- `getQueue(priority)`
- `setNextAction(leadId, action)`
- `getNextAction(leadId)`
- `getLeadTimeline(leadId)`
- `markActionResolved(eventId)`

Suggested keys:

- `lead:{lead_id}`
- `account:{account_id}`
- `event:{event_id}`
- `workflow_queue:high_priority`
- `workflow_queue:medium_priority`
- `next_action:{lead_id}`
- `proposal_status:{account_id}`
- `gtm:lead_events`
- `gtm:email_events`
- `gtm:meeting_events`
- `gtm:proposal_events`
- `gtm:objection_events`

## Future Improvements

- CRM integration with HubSpot/Salesforce
- Real Cognee ingestion pipeline from PDFs, Docs, and call transcripts
- Redis Streams for live event updates
- Role-based access control
- Proposal export to DOCX/PDF
- Email sending integration
- Call transcript ingestion and post-call summary
