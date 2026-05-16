import Link from "next/link";
import { ArrowRight, CalendarCheck, HelpCircle, MailPlus, MessageSquareText, UsersRound } from "lucide-react";
import { api } from "@/lib/api";
import { EventTimeline } from "@/components/EventTimeline";
import { RecommendationCard } from "@/components/RecommendationCard";

export const dynamic = "force-dynamic";

const quickActions = [
  { href: "/meeting-prep", label: "Prepare for client meeting", icon: CalendarCheck },
  { href: "/ask", label: "Ask sales knowledgebase", icon: MessageSquareText },
  { href: "/meeting-prep", label: "Generate discovery questions", icon: HelpCircle },
  { href: "/proposal", label: "Generate follow-up email", icon: MailPlus },
  { href: "/workflow", label: "View lead queue", icon: UsersRound }
];

export default async function DashboardPage() {
  const data = await api.dashboard();
  const metrics = data.metrics;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-700">Moksha GTM Copilot</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">Sales command center</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Total leads", metrics.totalLeads],
          ["Hot leads", metrics.hotLeads],
          ["Proposal requested", metrics.proposalRequested],
          ["High-priority Redis events", metrics.highPriorityEvents]
        ].map(([label, value]) => (
          <section key={label} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-semibold text-slate-950">{value}</p>
          </section>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-950">Quick actions</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {quickActions.map((action) => (
              <Link key={action.label} href={action.href} className="flex items-center justify-between rounded-lg border border-slate-200 p-4 hover:border-blue-200 hover:bg-blue-50">
                <span className="flex items-center gap-3 text-sm font-medium text-slate-800">
                  <action.icon className="h-4 w-4 text-blue-600" />
                  {action.label}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
            ))}
          </div>
        </section>
        <RecommendationCard>
          {data.suggestedNextActions?.[0] ?? "Generate a meeting brief for the hottest lead before the next call."}
        </RecommendationCard>
      </div>
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-semibold text-slate-950">High-priority Redis workflow</h2>
          <EventTimeline events={data.recentActivity ?? []} />
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-semibold text-slate-950">Suggested next actions</h2>
          <div className="space-y-3">
            {(data.suggestedNextActions ?? []).map((action: string) => (
              <div key={action} className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700">{action}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
