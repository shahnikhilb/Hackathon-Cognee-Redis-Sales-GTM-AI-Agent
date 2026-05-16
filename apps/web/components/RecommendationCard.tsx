import { Sparkles } from "lucide-react";

export function RecommendationCard({ title = "Recommended next action", children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-emerald-100 bg-emerald-50 p-4 shadow-sm">
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-800">
        <Sparkles className="h-4 w-4" />
        {title}
      </div>
      <div className="text-sm leading-6 text-emerald-950">{children}</div>
    </section>
  );
}

