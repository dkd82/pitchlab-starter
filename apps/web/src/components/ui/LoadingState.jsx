export function LoadingState({ label = 'Chargement' }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6" role="status" aria-live="polite">
      <div className="h-3 w-36 rounded bg-slate-200" />
      <div className="mt-4 space-y-3">
        <div className="h-12 rounded-md bg-slate-100" />
        <div className="h-12 rounded-md bg-slate-100" />
        <div className="h-12 rounded-md bg-slate-100" />
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}
