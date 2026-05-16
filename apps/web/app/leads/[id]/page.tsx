import { api } from "@/lib/api";
import { EventTimeline } from "@/components/EventTimeline";
import { RecommendationCard } from "@/components/RecommendationCard";

export const dynamic = "force-dynamic";

export default async function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await api.lead(id);
  const lead = data.lead;
  const account = data.account;
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-700">{account?.name}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">{lead.contactName} · {lead.buyerRole}</h1>
      </div>
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-slate-950">Lead profile</h2>
            <span className="rounded-full bg-rose-50 px-3 py-1 text-sm font-semibold text-rose-700">{lead.temperature}</span>
          </div>
          <dl className="mt-4 space-y-3 text-sm">
            <Row label="Lead score" value={lead.score} />
            <Row label="Region" value={account.region} />
            <Row label="Industry" value={account.industry} />
            <Row label="Pain point" value={lead.painPoint} />
            <Row label="Capability" value={lead.capabilityInterest} />
            <Row label="Last interaction" value={lead.lastInteraction} />
          </dl>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Generate discovery questions", "Generate follow-up email", "Generate proposal outline", "Mark as proposal requested", "Add objection", "Push to high-priority queue"].map((label) => (
              <button key={label} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">{label}</button>
            ))}
          </div>
        </section>
        <div className="space-y-4">
          <RecommendationCard>{data.nextAction ?? "Generate a meeting brief and validate project timing."}</RecommendationCard>
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-3 font-semibold text-slate-950">Related proposals</h2>
            <div className="space-y-3">
              {data.relatedProposals?.map((proposal: any) => <div key={proposal.id} className="rounded-md bg-slate-50 p-3 text-sm">{proposal.id}: {proposal.title}</div>)}
            </div>
          </section>
        </div>
      </div>
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-semibold text-slate-950">Related conversation notes</h2>
          <div className="space-y-3">
            {data.relatedConversations?.map((note: any) => <div key={note.id} className="rounded-md bg-slate-50 p-3 text-sm"><b>{note.id}: {note.title}</b><p className="mt-1 text-slate-600">{note.summary}</p></div>)}
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-semibold text-slate-950">Redis event timeline</h2>
          <EventTimeline events={data.events ?? []} />
        </div>
      </section>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-4">
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-slate-900">{value}</dd>
    </div>
  );
}
