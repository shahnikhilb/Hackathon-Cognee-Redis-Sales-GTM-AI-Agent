"use client";

import { useState } from "react";
import { Wand2 } from "lucide-react";
import { api } from "@/lib/api";
import { RecommendationCard } from "@/components/RecommendationCard";
import { SourceChip } from "@/components/SourceChip";

export default function MeetingPrepPage() {
  const [form, setForm] = useState({
    companyName: "NorthBridge Health Systems",
    industry: "Healthcare",
    region: "USA",
    buyerRole: "CIO",
    painPoint: "wants AI for document intake",
    capabilityInterest: "AI document intake"
  });
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    try {
      setResult(await api.meetingPrep(form));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-700">Client Meeting Prep</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">Prepare for first meeting</h1>
      </div>
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Object.entries(form).map(([key, value]) => (
            <label key={key} className="space-y-1">
              <span className="text-sm font-medium capitalize text-slate-700">{key.replace(/([A-Z])/g, " $1")}</span>
              <input value={value} onChange={(event) => setForm({ ...form, [key]: event.target.value })} className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-blue-300" />
            </label>
          ))}
        </div>
        <button onClick={submit} disabled={loading} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
          <Wand2 className="h-4 w-4" />
          Generate prep
        </button>
      </section>
      {result ? (
        <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
          <div className="space-y-4">
            <Card title="Account brief">{result.accountBrief}</Card>
            <ListCard title="Discovery questions" items={result.discoveryQuestions} />
            <ListCard title="Technical questions" items={result.technicalQuestions} />
            <ListCard title="Likely objections" items={result.likelyObjections} />
            <ListCard title="Suggested meeting agenda" items={result.suggestedMeetingAgenda} />
          </div>
          <div className="space-y-4">
            <RecommendationCard>{result.recommendedNextAction}</RecommendationCard>
            <ListCard title="Relevant Moksha capabilities" items={result.relevantCapabilities} />
            <ReferenceList title="Similar conversations from Cognee" items={result.similarConversations} />
            <ReferenceList title="Relevant proposal examples" items={result.relevantProposals} />
            <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="mb-3 font-semibold text-slate-950">Cognee retrieved sources</h2>
              <div className="flex flex-wrap gap-2">
                {result.sources?.slice(0, 8).map((source: any) => <SourceChip key={source.id} id={source.id} title={source.title} type={source.type} />)}
              </div>
            </section>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-2 font-semibold text-slate-950">{title}</h2>
      <div className="text-sm leading-6 text-slate-700">{children}</div>
    </section>
  );
}

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <Card title={title}>
      <ul className="space-y-2">
        {items?.map((item) => <li key={item} className="rounded-md bg-slate-50 p-2">{item}</li>)}
      </ul>
    </Card>
  );
}

function ReferenceList({ title, items }: { title: string; items: Array<{ id: string; title: string; summary: string }> }) {
  return (
    <Card title={title}>
      <div className="space-y-3">
        {items?.map((item) => (
          <div key={item.id} className="rounded-md bg-slate-50 p-3">
            <p className="font-medium text-slate-900">{item.id}: {item.title}</p>
            <p className="mt-1 line-clamp-3 text-slate-600">{item.summary}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

