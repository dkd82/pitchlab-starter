export function SlideSidebar({ onSelectSlide, saving, selectedSlideId, slides }) {
  function handleKeyDown(event, index) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const nextIndex = event.key === 'ArrowDown'
      ? Math.min(slides.length - 1, index + 1)
      : Math.max(0, index - 1);
    onSelectSlide(slides[nextIndex].id);
  }

  return (
    <aside className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
      <h2 className="px-1 text-sm font-semibold uppercase tracking-wide text-slate-600">Slides</h2>
      <div className="mt-3 space-y-2" role="listbox" aria-label="Slides du deck">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => onSelectSlide(slide.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            disabled={saving}
            role="option"
            aria-selected={slide.id === selectedSlideId}
            className={`w-full rounded-md border px-3 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 disabled:opacity-60 ${
              slide.id === selectedSlideId
                ? 'border-cyan-700 bg-cyan-50'
                : 'border-slate-200 bg-white hover:bg-slate-50'
            }`}
          >
            <span className="block text-xs font-semibold text-slate-500">Slide {slide.order}</span>
            <span className="mt-1 block text-sm font-semibold text-slate-950">{slide.title}</span>
            <span className="mt-1 block text-xs text-slate-600">{slide.kind}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
