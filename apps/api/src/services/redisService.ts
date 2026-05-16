import { Redis } from "ioredis";
import { nanoid } from "nanoid";
import { sampleEvents } from "../data/syntheticKnowledgebase.js";
import type { Priority, WorkflowEvent } from "../types/index.js";
import { recommendActionForEvent } from "./recommendationService.js";

class RedisService {
  private client: Redis | null = null;
  private memoryEvents = new Map<string, WorkflowEvent>();
  private memoryQueues: Record<Priority, string[]> = { high: [], medium: [], low: [] };
  private memoryNextActions = new Map<string, string>();

  constructor() {
    const useMock = process.env.USE_MOCK_REDIS !== "false";
    if (!useMock && process.env.REDIS_URL) {
      this.client = new Redis(process.env.REDIS_URL, { maxRetriesPerRequest: 1, lazyConnect: true });
      this.client.on("error", () => {
        this.client = null;
      });
    }
    this.seedMemory();
  }

  async connect() {
    if (this.client && this.client.status === "wait") {
      await this.client.connect();
    }
  }

  async createEvent(event: Omit<WorkflowEvent, "id" | "created_at" | "recommended_action"> & { id?: string }) {
    const workflowEvent: WorkflowEvent = {
      id: event.id ?? `EV_${nanoid(8)}`,
      event_type: event.event_type,
      lead_id: event.lead_id,
      account_id: event.account_id,
      priority: event.priority,
      payload: event.payload,
      created_at: new Date().toISOString(),
      recommended_action: recommendActionForEvent(event.event_type, event.lead_id, event.payload)
    };

    if (!this.client) {
      this.memoryEvents.set(workflowEvent.id, workflowEvent);
      this.pushMemoryQueue(workflowEvent.priority, workflowEvent.id);
      this.memoryNextActions.set(workflowEvent.lead_id, workflowEvent.recommended_action);
      return workflowEvent;
    }

    await this.client.set(`event:${workflowEvent.id}`, JSON.stringify(workflowEvent));
    await this.pushToQueue(workflowEvent.priority, workflowEvent.id);
    await this.setNextAction(workflowEvent.lead_id, workflowEvent.recommended_action);
    await this.client.lpush(`gtm:${workflowEvent.event_type.replace(".", "_")}_events`, workflowEvent.id);
    return workflowEvent;
  }

  async pushToQueue(priority: Priority, eventId: string) {
    if (!this.client) {
      this.pushMemoryQueue(priority, eventId);
      return;
    }
    await this.client.lpush(this.queueKey(priority), eventId);
  }

  async getQueue(priority: Priority) {
    if (!this.client) {
      return this.memoryQueues[priority].map((id) => this.memoryEvents.get(id)).filter(Boolean) as WorkflowEvent[];
    }
    const ids = await this.client.lrange(this.queueKey(priority), 0, 50);
    const events = await Promise.all(ids.map((id: string) => this.client!.get(`event:${id}`)));
    return events.filter(Boolean).map((payload: string | null) => JSON.parse(payload!) as WorkflowEvent);
  }

  async setNextAction(leadId: string, action: string) {
    if (!this.client) {
      this.memoryNextActions.set(leadId, action);
      return;
    }
    await this.client.set(`next_action:${leadId}`, action);
  }

  async getNextAction(leadId: string) {
    if (!this.client) return this.memoryNextActions.get(leadId) ?? null;
    return this.client.get(`next_action:${leadId}`);
  }

  async getLeadTimeline(leadId: string) {
    if (!this.client) {
      return [...this.memoryEvents.values()]
        .filter((event) => event.lead_id === leadId)
        .sort((a, b) => b.created_at.localeCompare(a.created_at));
    }
    const high = await this.getQueue("high");
    const medium = await this.getQueue("medium");
    const low = await this.getQueue("low");
    return [...high, ...medium, ...low].filter((event) => event.lead_id === leadId);
  }

  async markActionResolved(eventId: string) {
    if (!this.client) {
      const event = this.memoryEvents.get(eventId);
      if (event) this.memoryEvents.set(eventId, { ...event, resolved: true });
      return event ? { ...event, resolved: true } : null;
    }
    const payload = await this.client.get(`event:${eventId}`);
    if (!payload) return null;
    const event = { ...(JSON.parse(payload) as WorkflowEvent), resolved: true };
    await this.client.set(`event:${eventId}`, JSON.stringify(event));
    return event;
  }

  async dashboardEvents() {
    const high = await this.getQueue("high");
    const medium = await this.getQueue("medium");
    return [...high, ...medium].slice(0, 8);
  }

  private queueKey(priority: Priority) {
    if (priority === "high") return "workflow_queue:high_priority";
    if (priority === "medium") return "workflow_queue:medium_priority";
    return "workflow_queue:low_priority";
  }

  private pushMemoryQueue(priority: Priority, eventId: string) {
    if (!this.memoryQueues[priority].includes(eventId)) {
      this.memoryQueues[priority].unshift(eventId);
    }
  }

  private seedMemory() {
    for (const event of sampleEvents) {
      this.memoryEvents.set(event.id, event);
      this.pushMemoryQueue(event.priority, event.id);
      this.memoryNextActions.set(event.lead_id, event.recommended_action);
    }
  }
}

export const redisService = new RedisService();
