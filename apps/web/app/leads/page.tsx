import { api } from "@/lib/api";
import { LeadCard } from "@/components/LeadCard";

export const dynamic = "force-dynamic";

export default async function LeadsPage() {
  const data = await api.leads();
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-700">Lead intelligence</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">Leads</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.leads.map((lead) => <LeadCard key={lead.id} lead={lead} />)}
      </div>
    </div>
  );
}
