"use client";

import { useState } from "react";
import { FileText } from "lucide-react";
import { api } from "@/lib/api";
import { ProposalPreview } from "@/components/ProposalPreview";
import { SourceChip } from "@/components/SourceChip";

export default function ProposalPage() {
  const [form, setForm] = useState({
    clientName: "NorthBridge Health Systems",
    industry: "Healthcare",
    region: "USA",
    useCase: "AI document intake",
    budgetRange: "USD 25,000 to 50,000",
    timeline: "6 weeks",
    keyPainPoints: "manual referral packet review, compliance burden, poor scan quality",
    requiredCapabilities: "OCR, RAG, human review, cloud deployment"
  });
  const [result, setResult] = useState<any>(null);

  async function submit() {
    setResult(await api.proposal({
      ...form,
      keyPainPoints: form.keyPainPoints.split(",").map((item) => item.trim()),
      requiredCapabilities: form.requiredCapabilities.split(",").map((item) => item.trim())
    }));
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-700">Cognee proposal retrieval</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">Proposal Generator</h1>
      </div>
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          {Object.entries(form).map(([key, value]) => (
            <label key={key} className="space-y-1">
              <span className="text-sm font-medium capitalize text-slate-700">{key.replace(/([A-Z])/g, " $1")}</span>
              <input value={value} onChange={(event) => setForm({ ...form, [key]: event.target.value })} className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-blue-300" />
            </label>
          ))}
        </div>
        <button onClick={submit} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white">
          <FileText className="h-4 w-4" />
          Generate proposal
        </button>
      </section>
      {result ? (
        <section className="grid gap-6 xl:grid-cols-[1fr_0.6fr]">
          <ProposalPreview content={result.proposal} />
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="mb-3 font-semibold text-slate-950">Retrieved similar proposals</h2>
            <div className="flex flex-wrap gap-2">
              {result.sources?.map((source: any) => <SourceChip key={source.id} id={source.id} title={source.title} type={source.type} />)}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}

