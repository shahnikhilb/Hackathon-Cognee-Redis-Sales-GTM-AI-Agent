"use client";

import { useState } from "react";
import { SendHorizontal } from "lucide-react";
import { api } from "@/lib/api";
import type { KnowledgeSource } from "@/lib/types";
import { SourceChip } from "./SourceChip";

export function ChatPanel() {
  const [question, setQuestion] = useState("I am meeting a healthcare CIO in the USA who wants AI for document intake. What should I ask?");
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState<KnowledgeSource[]>([]);
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    try {
      const result = await api.ask({ question, context: {} });
      setAnswer(result.answer);
      setSources(result.sources ?? []);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="min-h-72 rounded-lg bg-slate-50 p-4">
        {answer ? <div className="whitespace-pre-wrap text-sm leading-6 text-slate-800">{answer}</div> : <p className="text-sm text-slate-500">Ask the Cognee-backed sales memory anything.</p>}
      </div>
      {sources.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {sources.slice(0, 6).map((source) => <SourceChip key={source.id} id={source.id} title={source.title} type={source.type} />)}
        </div>
      ) : null}
      <div className="mt-4 flex gap-2">
        <textarea value={question} onChange={(event) => setQuestion(event.target.value)} className="min-h-20 flex-1 rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-blue-300" />
        <button onClick={submit} disabled={loading} className="inline-flex w-14 items-center justify-center rounded-lg bg-blue-600 text-white disabled:opacity-50" title="Send">
          <SendHorizontal className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

