import { useState } from 'react';

const styles = [
  { value: 'vc', label: 'VC' },
  { value: 'corporate', label: 'Corporate' },
  { value: 'startup', label: 'Startup' },
  { value: 'social', label: 'Social impact' }
];

export function DeckCreateForm({ disabled, onSubmit }) {
  const [title, setTitle] = useState('');
  const [audience, setAudience] = useState('');
  const [style, setStyle] = useState('vc');

  async function handleSubmit(event) {
    event.preventDefault();
    await onSubmit({ title, audience, style });
    setTitle('');
    setAudience('');
    setStyle('vc');
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-slate-950">Nouveau deck</h2>
        <p className="text-sm text-slate-600">Creez une base investor-ready.</p>
      </div>
      <div>
        <label htmlFor="deck-title" className="mb-1 block text-sm font-medium text-slate-800">
          Titre
        </label>
        <input
          id="deck-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          disabled={disabled}
          required
          maxLength={120}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-700 disabled:bg-slate-100"
        />
      </div>
      <div>
        <label htmlFor="deck-audience" className="mb-1 block text-sm font-medium text-slate-800">
          Audience
        </label>
        <input
          id="deck-audience"
          value={audience}
          onChange={(event) => setAudience(event.target.value)}
          disabled={disabled}
          required
          maxLength={200}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-700 disabled:bg-slate-100"
        />
      </div>
      <div>
        <label htmlFor="deck-style" className="mb-1 block text-sm font-medium text-slate-800">
          Style
        </label>
        <select
          id="deck-style"
          value={style}
          onChange={(event) => setStyle(event.target.value)}
          disabled={disabled}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-700 disabled:bg-slate-100"
        >
          {styles.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        disabled={disabled || !title.trim() || !audience.trim()}
        className="w-full rounded-md bg-cyan-700 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        Creer le deck
      </button>
    </form>
  );
}
