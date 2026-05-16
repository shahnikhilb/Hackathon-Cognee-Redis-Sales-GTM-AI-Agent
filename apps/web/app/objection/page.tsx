"use client";

import { useState } from "react";
import { ShieldQuestion } from "lucide-react";
import { api } from "@/lib/api";
import { SourceChip } from "@/components/SourceChip";

export default function ObjectionPage() {
  const [objectionText, setObjectionText] = useState("Why do we need blockchain? Can this be done with a normal database?");
  const [capabilityArea, setCapabilityArea] = useState("Blockchain");
  const [result, setResult] = useState<any>(null);

  async function submit() {
    setResult(await api.objection({ objectionText, capabilityArea }));
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-700">Battlecard-powered coaching</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">Objection Coach</h1>
      </div>
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-[1fr_220px]">
          <textarea value={objectionText} onChange={(event) => setObjectionText(event.target.value)} className="min-h-28 rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-blue-300" />
          <input value={capabilityArea} onChange={(event) => setCapabilityArea(event.target.value)} className="h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-blue-300" />
        </div>
        <button onClick={submit} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white">
          <ShieldQuestion className="h-4 w-4" />
          Generate response
        </button>
      </section>
      {result ? (
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="whitespace-pre-wrap text-sm leading-6 text-slate-800">{result.answer}</div>
          <div className="mt-4 flex flex-wrap gap-2">
            {result.sources?.map((source: any) => <SourceChip key={source.id} id={source.id} title={source.title} type={source.type} />)}
          </div>
        </section>
      ) : null}
    </div>
  );
}

