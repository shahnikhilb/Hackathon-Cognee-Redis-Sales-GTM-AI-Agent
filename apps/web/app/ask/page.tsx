import { ChatPanel } from "@/components/ChatPanel";

export default function AskPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-700">Cognee sales memory</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">Ask Knowledgebase</h1>
      </div>
      <ChatPanel />
    </div>
  );
}

