import type { Lead } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:4000";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}/api${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {})
    },
    cache: "no-store"
  });
  if (!response.ok) {
    throw new Error(await response.text());
  }
  return response.json() as Promise<T>;
}

export const api = {
  dashboard: () => request<any>("/dashboard"),
  leads: () => request<{ leads: Lead[] }>("/leads"),
  lead: (id: string) => request<any>(`/leads/${id}`),
  workflow: () => request<any>("/workflow-queue"),
  ask: (body: unknown) => request<any>("/ask", { method: "POST", body: JSON.stringify(body) }),
  meetingPrep: (body: unknown) => request<any>("/meeting-prep", { method: "POST", body: JSON.stringify(body) }),
  proposal: (body: unknown) => request<any>("/proposal", { method: "POST", body: JSON.stringify(body) }),
  objection: (body: unknown) => request<any>("/objection", { method: "POST", body: JSON.stringify(body) }),
  event: (body: unknown) => request<any>("/events", { method: "POST", body: JSON.stringify(body) }),
  resolveEvent: (id: string) => request<any>(`/events/${id}/resolve`, { method: "POST" })
};

