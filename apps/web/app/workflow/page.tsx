import { api } from "@/lib/api";
import { EventTimeline } from "@/components/EventTimeline";

export const dynamic = "force-dynamic";

export default async function WorkflowPage() {
  const data = await api.workflow();
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-700">Redis workflow state</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">Workflow Queue</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-rose-100 bg-rose-50 p-5">
          <h2 className="mb-4 font-semibold text-rose-900">High priority queue</h2>
          <EventTimeline events={data.high ?? []} />
        </section>
        <section className="rounded-lg border border-amber-100 bg-amber-50 p-5">
          <h2 className="mb-4 font-semibold text-amber-900">Medium priority queue</h2>
          <EventTimeline events={data.medium ?? []} />
        </section>
      </div>
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 font-semibold text-slate-950">Recent events</h2>
        <EventTimeline events={data.recentEvents ?? []} />
      </section>
    </div>
  );
}
