export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-700">Architecture</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">Settings</h1>
      </div>
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-semibold text-slate-950">Environment</h2>
        <div className="mt-4 grid gap-3 text-sm text-slate-700">
          <div className="rounded-md bg-slate-50 p-3">USE_MOCK_COGNEE controls local markdown/JSON retrieval vs real Cognee API.</div>
          <div className="rounded-md bg-slate-50 p-3">USE_MOCK_REDIS controls in-memory workflow state vs Redis.</div>
          <div className="rounded-md bg-slate-50 p-3">OPENAI_API_KEY enables LLM generation; without it, deterministic grounded fallback answers are used.</div>
        </div>
      </section>
    </div>
  );
}

