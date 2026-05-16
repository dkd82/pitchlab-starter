import { useEffect, useMemo, useState } from 'react';
import { SlideDetailPanel } from './SlideDetailPanel.jsx';
import { SlideEditorCanvas } from './SlideEditorCanvas.jsx';
import { SlideSidebar } from './SlideSidebar.jsx';
import { EmptyState } from './ui/EmptyState.jsx';
import { InlineError } from './ui/InlineError.jsx';
import { LoadingState } from './ui/LoadingState.jsx';

function createDraft(slide) {
  return {
    kind: slide?.kind || 'problem',
    title: slide?.title || '',
    body: slide?.body || '',
    notes: slide?.notes || '',
    order: slide?.order || 1
  };
}

export function EditorView({
  currentDeck,
  editorLoading,
  error,
  onBackToLibrary,
  onCreateSlide,
  onDeleteSlide,
  onRetry,
  onSelectSlide,
  onUpdateSlide,
  saving,
  selectedSlide,
  selectedSlideId
}) {
  const [draft, setDraft] = useState(createDraft(selectedSlide));
  const [localMessage, setLocalMessage] = useState('');

  useEffect(() => {
    setDraft(createDraft(selectedSlide));
    setLocalMessage('');
  }, [selectedSlide]);

  const dirty = useMemo(() => {
    if (!selectedSlide) return false;
    return (
      draft.kind !== selectedSlide.kind ||
      draft.title !== selectedSlide.title ||
      draft.body !== selectedSlide.body ||
      (draft.notes || null) !== selectedSlide.notes ||
      Number(draft.order) !== selectedSlide.order
    );
  }, [draft, selectedSlide]);

  async function handleSave() {
    if (!selectedSlide) return;
    setLocalMessage('');
    await onUpdateSlide(selectedSlide.id, {
      kind: draft.kind,
      title: draft.title,
      body: draft.body,
      notes: draft.notes.trim() ? draft.notes : null,
      order: Number(draft.order)
    });
    setLocalMessage('Slide enregistree.');
  }

  if (editorLoading) {
    return <LoadingState label="Chargement du deck" />;
  }

  if (!currentDeck) {
    return (
      <EmptyState
        title="Aucun deck selectionne"
        description="Retournez a la Library pour choisir ou creer un deck."
        actionLabel="Retour a la Library"
        onAction={onBackToLibrary}
      />
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={onBackToLibrary}
            className="mb-2 text-sm font-semibold text-cyan-800 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
          >
            Retour Library
          </button>
          <h1 className="text-2xl font-bold text-slate-950">{currentDeck.title}</h1>
          <p className="text-sm text-slate-600">{currentDeck.audience}</p>
        </div>
        <button
          type="button"
          onClick={onCreateSlide}
          disabled={saving}
          className="rounded-md bg-cyan-700 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 disabled:bg-slate-400"
        >
          Ajouter une slide
        </button>
      </div>

      {error ? <InlineError error={error} onRetry={onRetry} /> : null}

      {currentDeck.slides.length === 0 ? (
        <EmptyState
          title="Aucune slide"
          description="Ajoutez une premiere slide pour commencer le deck."
          actionLabel="Ajouter une slide"
          onAction={onCreateSlide}
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)_320px]">
          <SlideSidebar
            onSelectSlide={onSelectSlide}
            saving={saving}
            selectedSlideId={selectedSlideId}
            slides={currentDeck.slides}
          />
          <SlideEditorCanvas
            draft={draft}
            dirty={dirty}
            localMessage={localMessage}
            onChange={setDraft}
            onSave={handleSave}
            saving={saving}
            selectedSlide={selectedSlide}
          />
          <SlideDetailPanel
            draft={draft}
            onChange={setDraft}
            onDelete={() => selectedSlide && onDeleteSlide(selectedSlide.id)}
            saving={saving}
            slideCount={currentDeck.slides.length}
          />
        </div>
      )}
    </section>
  );
}
