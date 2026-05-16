import { MarkdownPreview } from './MarkdownPreview.jsx';

export function SlideEditorCanvas({ dirty, draft, localMessage, onChange, onSave, saving, selectedSlide }) {
  if (!selectedSlide) {
    return (
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-600">Selectionnez une slide.</p>
      </section>
    );
  }

  return (
    <section className="grid gap-4 xl:grid-cols-2">
      <form
        className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
        onSubmit={(event) => {
          event.preventDefault();
          onSave();
        }}
      >
        <div>
          <label htmlFor="slide-title" className="mb-1 block text-sm font-medium text-slate-800">
            Titre de slide
          </label>
          <input
            id="slide-title"
            value={draft.title}
            onChange={(event) => onChange((current) => ({ ...current, title: event.target.value }))}
            disabled={saving}
            required
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-700 disabled:bg-slate-100"
          />
        </div>
        <div>
          <label htmlFor="slide-body" className="mb-1 block text-sm font-medium text-slate-800">
            Canvas markdown
          </label>
          <textarea
            id="slide-body"
            value={draft.body}
            onChange={(event) => onChange((current) => ({ ...current, body: event.target.value }))}
            disabled={saving}
            required
            rows={16}
            className="w-full resize-y rounded-md border border-slate-300 px-3 py-2 font-mono text-sm leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-700 disabled:bg-slate-100"
          />
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-slate-600" aria-live="polite">
            {saving ? 'Enregistrement...' : localMessage || (dirty ? 'Modifications non enregistrees.' : 'A jour.')}
          </p>
          <button
            type="submit"
            disabled={saving || !dirty || !draft.title.trim() || !draft.body.trim()}
            className="rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 disabled:bg-slate-400"
          >
            Enregistrer
          </button>
        </div>
      </form>
      <MarkdownPreview markdown={draft.body} title={draft.title} />
    </section>
  );
}
