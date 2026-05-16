export function ProposalPreview({ content }: { content: string }) {
  return (
    <pre className="max-h-[620px] whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-800 shadow-sm">
      {content}
    </pre>
  );
}

