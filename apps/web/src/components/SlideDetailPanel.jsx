const kinds = ['cover', 'problem', 'solution', 'market', 'product', 'traction', 'team', 'ask', 'quote', 'closing'];

export function SlideDetailPanel({ draft, onChange, onDelete, saving, slideCount }) {
  return (
    <aside className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-slate-950">Detail slide</h2>
        <p className="text-sm text-slate-600">Structure, ordre et notes speaker.</p>
      </div>
      <div>
        <label htmlFor="slide-kind" className="mb-1 block text-sm font-medium text-slate-800">
          Type
        </label>
        <select
          id="slide-kind"
          value={draft.kind}
          onChange={(event) => onChange((current) => ({ ...current, kind: event.target.value }))}
          disabled={saving}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-700 disabled:bg-slate-100"
        >
          {kinds.map((kind) => (
            <option key={kind} value={kind}>
              {kind}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="slide-order" className="mb-1 block text-sm font-medium text-slate-800">
          Ordre
        </label>
        <input
          id="slide-order"
          type="number"
          min="1"
          max={slideCount}
          value={draft.order}
          onChange={(event) => onChange((current) => ({ ...current, order: event.target.value }))}
          disabled={saving}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-700 disabled:bg-slate-100"
        />
      </div>
      <div>
        <label htmlFor="slide-notes" className="mb-1 block text-sm font-medium text-slate-800">
          Notes
        </label>
        <textarea
          id="slide-notes"
          value={draft.notes}
          onChange={(event) => onChange((current) => ({ ...current, notes: event.target.value }))}
          disabled={saving}
          rows={8}
          className="w-full resize-y rounded-md border border-slate-300 px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-700 disabled:bg-slate-100"
        />
      </div>
      <button
        type="button"
        onClick={onDelete}
        disabled={saving}
        className="w-full rounded-md border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:text-slate-400"
      >
        Supprimer la slide
      </button>
    </aside>
  );
}
