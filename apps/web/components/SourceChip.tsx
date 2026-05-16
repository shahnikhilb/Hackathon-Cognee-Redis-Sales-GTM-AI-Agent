import { DatabaseZap } from "lucide-react";

export function SourceChip({ id, title, type }: { id: string; title: string; type?: string }) {
  return (
    <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
      <DatabaseZap className="h-3.5 w-3.5 shrink-0" />
      <span className="truncate">{id}: {title}</span>
      {type ? <span className="text-blue-400">/{type}</span> : null}
    </span>
  );
}

