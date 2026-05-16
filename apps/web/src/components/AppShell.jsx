import { EditorView } from './EditorView.jsx';
import { LibraryView } from './LibraryView.jsx';

function TopBar({ apiMode, onBackToLibrary, view }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={onBackToLibrary}
          className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
          aria-label="Retourner a la bibliotheque"
        >
          <div className="text-lg font-bold text-slate-950">PitchLab</div>
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {view === 'editor' ? 'Editor' : 'Library'}
          </div>
        </button>
        <span className="rounded-md border border-slate-300 px-3 py-1 text-sm font-medium text-slate-700">
          {apiMode === 'demo' ? 'Mode demo' : 'API connectee'}
        </span>
      </div>
    </header>
  );
}

export function AppShell(props) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <TopBar apiMode={props.apiMode} onBackToLibrary={props.onBackToLibrary} view={props.view} />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {props.view === 'library' ? (
          <LibraryView
            decks={props.decks}
            error={props.error}
            loading={props.loading}
            onCreateDeck={props.onCreateDeck}
            onDeleteDeck={props.onDeleteDeck}
            onOpenDeck={props.onOpenDeck}
            onRetry={props.onRetry}
            saving={props.saving}
            selectedDeckId={props.selectedDeckId}
          />
        ) : (
          <EditorView
            currentDeck={props.currentDeck}
            editorLoading={props.editorLoading}
            error={props.error}
            onBackToLibrary={props.onBackToLibrary}
            onCreateSlide={props.onCreateSlide}
            onDeleteSlide={props.onDeleteSlide}
            onRetry={props.onRetry}
            onSelectSlide={props.onSelectSlide}
            onUpdateSlide={props.onUpdateSlide}
            saving={props.saving}
            selectedSlide={props.selectedSlide}
            selectedSlideId={props.selectedSlideId}
          />
        )}
      </main>
    </div>
  );
}
