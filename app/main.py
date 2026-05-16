import hashlib
import json
import os
import uuid
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from typing import Any

import cognee
import redis.asyncio as redis
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.encoders import jsonable_encoder
from pydantic import BaseModel, Field


load_dotenv()


class KnowledgeIngestRequest(BaseModel):
    content: str = Field(..., min_length=1)
    title: str | None = None
    source_type: str = Field(default="sales_knowledge")
    dataset_name: str | None = None


class AskRequest(BaseModel):
    question: str = Field(..., min_length=1)
    datasets: list[str] | None = None
    use_cache: bool = True


class LeadCreateRequest(BaseModel):
    company_name: str = Field(..., min_length=1)
    website: str | None = None
    industry: str | None = None
    employee_count: str | None = None
    geography: str | None = None
    contact_name: str | None = None
    contact_role: str | None = None
    pain_points: list[str] = Field(default_factory=list)
    product_interest: str | None = None
    source: str | None = None
    notes: str | None = None


class LeadNoteRequest(BaseModel):
    note: str = Field(..., min_length=1)
    author: str | None = None
    dataset_name: str | None = None


class AppState:
    cognee_ready: bool = False
    redis_client: redis.Redis | None = None
    memory_leads: dict[str, dict[str, Any]] = {}
    memory_activity: list[dict[str, Any]] = []


state = AppState()


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


def default_dataset() -> str:
    return os.getenv("COGNEE_DEFAULT_DATASET", "gtm_sales_knowledge")


def lead_dataset() -> str:
    return os.getenv("COGNEE_LEAD_DATASET", "gtm_leads")


def cognee_credentials_configured(service_url: str | None, api_key: str | None) -> bool:
    if not service_url or not api_key:
        return False
    placeholders = ("your-tenant", "your-cognee-cloud-api-key", "your-api-key")
    return not any(placeholder in service_url or placeholder in api_key for placeholder in placeholders)


def cache_key(prefix: str, question: str, datasets: list[str] | None = None) -> str:
    normalized = " ".join(question.lower().split())
    scope = ",".join(sorted(datasets or [default_dataset()]))
    digest = hashlib.sha256(f"{scope}:{normalized}".encode("utf-8")).hexdigest()
    return f"gtm:{prefix}:{digest}"


def safe_json(value: Any) -> Any:
    try:
        return jsonable_encoder(value)
    except Exception:
        return repr(value)


async def log_activity(event: dict[str, Any]) -> None:
    payload_object = {"at": utc_now(), **event}
    if state.redis_client is None:
        state.memory_activity.insert(0, payload_object)
        state.memory_activity = state.memory_activity[:50]
        return

    payload = json.dumps(payload_object, default=str)
    await state.redis_client.lpush("gtm:activity", payload)
    await state.redis_client.ltrim("gtm:activity", 0, 49)


async def save_lead(lead_id: str, lead: dict[str, Any]) -> None:
    if state.redis_client is None:
        state.memory_leads[lead_id] = lead
        return

    await state.redis_client.hset("gtm:leads", lead_id, json.dumps(lead, default=str))


async def load_lead(lead_id: str) -> dict[str, Any] | None:
    if state.redis_client is None:
        return state.memory_leads.get(lead_id)

    payload = await state.redis_client.hget("gtm:leads", lead_id)
    return json.loads(payload) if payload else None


async def list_saved_leads() -> list[dict[str, Any]]:
    if state.redis_client is None:
        return list(state.memory_leads.values())

    leads = await state.redis_client.hgetall("gtm:leads")
    return [json.loads(payload) for payload in leads.values()]


def lead_query(lead: dict[str, Any]) -> str:
    pain_points = ", ".join(lead.get("pain_points") or []) or "unknown"
    return (
        "Use the sales knowledge base to help a new sales rep work this lead. "
        f"Company: {lead.get('company_name')}. "
        f"Industry: {lead.get('industry') or 'unknown'}. "
        f"Geography: {lead.get('geography') or 'unknown'}. "
        f"Contact: {lead.get('contact_name') or 'unknown'} "
        f"({lead.get('contact_role') or 'unknown role'}). "
        f"Pain points: {pain_points}. "
        f"Product interest: {lead.get('product_interest') or 'unknown'}. "
        "Return relevant value propositions, similar customers, objections, discovery questions, "
        "qualification criteria, and recommended next actions."
    )


def build_sales_brief(lead: dict[str, Any], evidence: Any, cached: bool) -> dict[str, Any]:
    pain_points = lead.get("pain_points") or []
    contact_role = lead.get("contact_role") or "the buyer"
    company = lead.get("company_name")
    product = lead.get("product_interest") or "the most relevant offer"

    return {
        "lead": lead,
        "cached": cached,
        "positioning": [
            f"Anchor the conversation on {company}'s likely priorities, then map them to {product}.",
            "Use company proof, objections, and qualification rules recalled from the sales knowledge base.",
        ],
        "discovery_questions": [
            f"What made this priority urgent for {contact_role} now?",
            "What workflow, cost, risk, or revenue metric is most affected today?",
            "What tools or vendors are already involved?",
            "Who besides this contact owns budget, technical validation, or final approval?",
        ],
        "pain_point_angles": pain_points or ["Ask the rep to confirm pain before pitching."],
        "next_actions": [
            "Review the recalled knowledge-base evidence below.",
            "Draft a personalized opener around the top pain point.",
            "Ask one business-impact question before presenting product detail.",
            "Log call notes back into this tool after the conversation.",
        ],
        "knowledge_base_evidence": evidence,
    }


@asynccontextmanager
async def lifespan(app: FastAPI):
    service_url = os.getenv("COGNEE_SERVICE_URL")
    api_key = os.getenv("COGNEE_API_KEY")
    redis_url = os.getenv("REDIS_URL")

    if redis_url:
        state.redis_client = redis.from_url(redis_url, decode_responses=True)
        try:
            await state.redis_client.ping()
        except Exception:
            state.redis_client = None

    if cognee_credentials_configured(service_url, api_key):
        await cognee.serve(url=service_url, api_key=api_key)
        state.cognee_ready = True
        await log_activity({"type": "startup", "message": "Connected to Cognee Cloud"})

    yield

    if state.cognee_ready:
        await cognee.disconnect()
    if state.redis_client is not None:
        await state.redis_client.aclose()


app = FastAPI(
    title="GTM Lead Assist",
    description="Sales knowledge ingestion and lead guidance using Cognee durable memory plus Redis fast state.",
    version="0.1.0",
    lifespan=lifespan,
)


@app.get("/health")
async def health() -> dict[str, Any]:
    return {
        "ok": state.cognee_ready,
        "cognee": "connected" if state.cognee_ready else "missing_credentials_or_connection_failed",
        "redis": "connected" if state.redis_client is not None else "not_connected",
        "sales_knowledge_dataset": default_dataset(),
        "lead_dataset": lead_dataset(),
    }


@app.post("/knowledge/ingest")
async def ingest_knowledge(request: KnowledgeIngestRequest) -> dict[str, Any]:
    if not state.cognee_ready:
        raise HTTPException(status_code=503, detail="Cognee Cloud is not connected. Set COGNEE_SERVICE_URL and COGNEE_API_KEY.")

    dataset_name = request.dataset_name or default_dataset()
    title = request.title or "Untitled sales knowledge"
    content = (
        f"# {title}\n\n"
        f"Source type: {request.source_type}\n"
        f"Ingested at: {utc_now()}\n\n"
        f"{request.content}"
    )

    result = await cognee.remember(content, dataset_name=dataset_name)
    await log_activity(
        {
            "type": "knowledge_ingest",
            "dataset": dataset_name,
            "title": title,
            "source_type": request.source_type,
            "content_length": len(request.content),
        }
    )

    return {"dataset": dataset_name, "result": safe_json(result)}


@app.post("/leads")
async def create_lead(request: LeadCreateRequest) -> dict[str, Any]:
    lead_id = str(uuid.uuid4())
    lead = {
        "id": lead_id,
        "created_at": utc_now(),
        "status": "new",
        **request.model_dump(),
    }

    await save_lead(lead_id, lead)
    await log_activity({"type": "lead_created", "lead_id": lead_id, "company": request.company_name})

    if state.cognee_ready:
        lead_memory = (
            f"# Lead: {request.company_name}\n\n"
            f"Lead ID: {lead_id}\n"
            f"Website: {request.website or 'unknown'}\n"
            f"Industry: {request.industry or 'unknown'}\n"
            f"Geography: {request.geography or 'unknown'}\n"
            f"Contact: {request.contact_name or 'unknown'} ({request.contact_role or 'unknown role'})\n"
            f"Pain points: {', '.join(request.pain_points) or 'unknown'}\n"
            f"Product interest: {request.product_interest or 'unknown'}\n"
            f"Source: {request.source or 'unknown'}\n\n"
            f"Notes:\n{request.notes or 'No notes yet.'}"
        )
        await cognee.remember(lead_memory, dataset_name=lead_dataset())

    return {"lead": lead}


@app.get("/leads")
async def list_leads() -> dict[str, Any]:
    return {"leads": await list_saved_leads()}


@app.get("/leads/{lead_id}")
async def get_lead(lead_id: str) -> dict[str, Any]:
    lead = await load_lead(lead_id)
    if lead is None:
        raise HTTPException(status_code=404, detail="Lead not found.")
    return {"lead": lead}


@app.post("/leads/{lead_id}/brief")
async def lead_brief(lead_id: str) -> dict[str, Any]:
    if not state.cognee_ready:
        raise HTTPException(status_code=503, detail="Cognee Cloud is not connected. Set COGNEE_SERVICE_URL and COGNEE_API_KEY.")

    lead = await load_lead(lead_id)
    if lead is None:
        raise HTTPException(status_code=404, detail="Lead not found.")

    query = lead_query(lead)
    key = cache_key("lead-brief", query, [default_dataset(), lead_dataset()])
    if state.redis_client is not None:
        cached = await state.redis_client.get(key)
        if cached:
            await log_activity({"type": "lead_brief_cache_hit", "lead_id": lead_id})
            return build_sales_brief(lead, json.loads(cached), cached=True)

    results = await cognee.recall(query_text=query, datasets=[default_dataset(), lead_dataset()])
    evidence = safe_json(results)

    if state.redis_client is not None:
        ttl = int(os.getenv("REDIS_CACHE_TTL_SECONDS", "3600"))
        await state.redis_client.setex(key, ttl, json.dumps(evidence, default=str))

    await log_activity({"type": "lead_brief_generated", "lead_id": lead_id, "company": lead.get("company_name")})
    return build_sales_brief(lead, evidence, cached=False)


@app.post("/leads/{lead_id}/notes")
async def add_lead_note(lead_id: str, request: LeadNoteRequest) -> dict[str, Any]:
    lead = await load_lead(lead_id)
    if lead is None:
        raise HTTPException(status_code=404, detail="Lead not found.")

    note = {
        "at": utc_now(),
        "author": request.author or "sales_rep",
        "note": request.note,
    }
    lead.setdefault("timeline", []).append(note)
    lead["status"] = "worked"
    await save_lead(lead_id, lead)

    if state.cognee_ready:
        content = (
            f"# Sales note for {lead.get('company_name')}\n\n"
            f"Lead ID: {lead_id}\n"
            f"Author: {note['author']}\n"
            f"Time: {note['at']}\n\n"
            f"{request.note}"
        )
        await cognee.remember(content, dataset_name=request.dataset_name or lead_dataset())

    await log_activity({"type": "lead_note_added", "lead_id": lead_id, "company": lead.get("company_name")})
    return {"lead": lead}


@app.post("/ask")
async def ask(request: AskRequest) -> dict[str, Any]:
    if not state.cognee_ready:
        raise HTTPException(status_code=503, detail="Cognee Cloud is not connected. Set COGNEE_SERVICE_URL and COGNEE_API_KEY.")

    key = cache_key("answer", request.question, request.datasets)
    if request.use_cache and state.redis_client is not None:
        cached = await state.redis_client.get(key)
        if cached:
            await log_activity({"type": "cache_hit", "question": request.question})
            return {"cached": True, "answer": json.loads(cached)}

    recall_kwargs: dict[str, Any] = {"query_text": request.question}
    if request.datasets:
        recall_kwargs["datasets"] = request.datasets

    results = await cognee.recall(**recall_kwargs)
    answer = safe_json(results)

    if request.use_cache and state.redis_client is not None:
        ttl = int(os.getenv("REDIS_CACHE_TTL_SECONDS", "3600"))
        await state.redis_client.setex(key, ttl, json.dumps(answer, default=str))

    await log_activity(
        {
            "type": "ask",
            "question": request.question,
            "datasets": request.datasets or [default_dataset()],
            "cached": False,
        }
    )

    return {"cached": False, "answer": answer}


@app.get("/activity")
async def activity() -> dict[str, Any]:
    if state.redis_client is None:
        return {"events": state.memory_activity}

    raw_events = await state.redis_client.lrange("gtm:activity", 0, 49)
    return {"events": [json.loads(event) for event in raw_events]}
