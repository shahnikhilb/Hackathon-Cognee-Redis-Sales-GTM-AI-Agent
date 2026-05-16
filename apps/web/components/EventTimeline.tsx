import { Clock3 } from "lucide-react";
import type { WorkflowEvent } from "@/lib/types";

export function EventTimeline({ events }: { events: WorkflowEvent[] }) {
  return (
    <div className="space-y-3">
      {events.map((event) => (
        <div key={event.id} className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <Clock3 className="h-3.5 w-3.5" />
            <span>{event.event_type}</span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5">{event.priority}</span>
          </div>
          <p className="mt-2 text-sm font-medium text-slate-900">{event.recommended_action}</p>
        </div>
      ))}
    </div>
  );
}

