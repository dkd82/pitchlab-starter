import { DeckCreateForm } from './DeckCreateForm.jsx';
import { DeckList } from './DeckList.jsx';
import { EmptyState } from './ui/EmptyState.jsx';
import { InlineError } from './ui/InlineError.jsx';
import { LoadingState } from './ui/LoadingState.jsx';

export function LibraryView({ decks, error, loading, onCreateDeck, onDeleteDeck, onOpenDeck, onRetry, saving, selectedDeckId }) {
  return (
    <section className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <div>
        <DeckCreateForm disabled={saving || loading} onSubmit={onCreateDeck} />
      </div>
      <div className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-950">Library</h1>
            <p className="mt-1 text-sm text-slate-600">Vos decks et leurs metadonnees.</p>
          </div>
        </div>

        {error ? <InlineError error={error} onRetry={onRetry} /> : null}
        {loading ? <LoadingState label="Chargement des decks" /> : null}
        {!loading && !error && decks.length === 0 ? (
          <EmptyState title="Aucun deck" description="Creez un premier deck pour commencer." />
        ) : null}
        {!loading && decks.length > 0 ? (
          <DeckList
            decks={decks}
            onDeleteDeck={onDeleteDeck}
            onOpenDeck={onOpenDeck}
            saving={saving}
            selectedDeckId={selectedDeckId}
          />
        ) : null}
      </div>
    </section>
  );
}
