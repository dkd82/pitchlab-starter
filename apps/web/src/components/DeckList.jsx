const styleLabels = {
  vc: 'VC',
  corporate: 'Corporate',
  startup: 'Startup',
  social: 'Social impact'
};

export function DeckList({ decks, onDeleteDeck, onOpenDeck, saving, selectedDeckId }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {decks.map((deck) => (
        <article key={deck.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">{deck.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{deck.audience}</p>
            </div>
            <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">
              {styleLabels[deck.style] || deck.style}
            </span>
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Cree le {new Date(deck.createdAt).toLocaleDateString('fr-FR')}
          </p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => onOpenDeck(deck.id)}
              disabled={saving}
              className="rounded-md bg-slate-950 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 disabled:bg-slate-400"
            >
              {selectedDeckId === deck.id ? 'Ouvrir' : 'Editer'}
            </button>
            <button
              type="button"
              onClick={() => onDeleteDeck(deck.id)}
              disabled={saving}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 disabled:text-slate-400"
            >
              Supprimer
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
