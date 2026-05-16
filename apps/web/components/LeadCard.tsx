import Link from "next/link";
import type { Lead } from "@/lib/types";

const tempClass: Record<string, string> = {
  Hot: "bg-rose-50 text-rose-700 border-rose-100",
  Warm: "bg-amber-50 text-amber-700 border-amber-100",
  Nurture: "bg-blue-50 text-blue-700 border-blue-100",
  "Low Priority": "bg-slate-50 text-slate-600 border-slate-100"
};

export function LeadCard({ lead }: { lead: Lead }) {
  return (
    <Link href={`/leads/${lead.id}`} className="block rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-950">{lead.account?.name ?? lead.id}</h3>
          <p className="mt-1 text-sm text-slate-500">{lead.contactName} · {lead.buyerRole}</p>
        </div>
        <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${tempClass[lead.temperature]}`}>{lead.temperature}</span>
      </div>
      <p className="mt-3 line-clamp-2 text-sm text-slate-700">{lead.painPoint}</p>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-700">{lead.capabilityInterest}</span>
        <span className="font-semibold text-blue-700">Score {lead.score}</span>
      </div>
    </Link>
  );
}

