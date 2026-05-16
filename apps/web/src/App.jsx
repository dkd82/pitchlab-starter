import { useCallback, useEffect, useMemo, useState } from 'react';
import { createApiClient } from './api/client.js';
import { AppShell } from './components/AppShell.jsx';

export default function App() {
  const client = useMemo(() => createApiClient(), []);
  const [view, setView] = useState('library');
  const [decks, setDecks] = useState([]);
  const [currentDeck, setCurrentDeck] = useState(null);
  const [selectedDeckId, setSelectedDeckId] = useState(null);
  const [selectedSlideId, setSelectedSlideId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editorLoading, setEditorLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const selectedSlide = currentDeck?.slides.find((slide) => slide.id === selectedSlideId) || null;

  const loadDecks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const nextDecks = await client.listDecks();
      setDecks(nextDecks);
    } catch (nextError) {
      setError(nextError);
    } finally {
      setLoading(false);
    }
  }, [client]);

  const openDeck = useCallback(async (deckId) => {
    setSelectedDeckId(deckId);
    setView('editor');
    setEditorLoading(true);
    setError(null);
    try {
      const deck = await client.getDeck(deckId);
      setCurrentDeck(deck);
      setSelectedSlideId(deck.slides[0]?.id || null);
    } catch (nextError) {
      setError(nextError);
      setCurrentDeck(null);
      setSelectedSlideId(null);
    } finally {
      setEditorLoading(false);
    }
  }, [client]);

  const refreshCurrentDeck = useCallback(async (deckId, preferredSlideId = null) => {
    const deck = await client.getDeck(deckId);
    setCurrentDeck(deck);
    setSelectedDeckId(deck.id);
    setDecks((items) => items.map((item) => (item.id === deck.id ? { ...deck, slides: undefined } : item)));
    const preferred = preferredSlideId && deck.slides.find((slide) => slide.id === preferredSlideId);
    setSelectedSlideId(preferred?.id || deck.slides[0]?.id || null);
    return deck;
  }, [client]);

  useEffect(() => {
    loadDecks();
  }, [loadDecks]);

  async function handleCreateDeck(payload) {
    setSaving(true);
    setError(null);
    try {
      const deck = await client.createDeck(payload);
      await loadDecks();
      await openDeck(deck.id);
    } catch (nextError) {
      setError(nextError);
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteDeck(deckId) {
    setSaving(true);
    setError(null);
    try {
      await client.deleteDeck(deckId);
      const nextDecks = await client.listDecks();
      setDecks(nextDecks);
      setCurrentDeck(null);
      setSelectedDeckId(null);
      setSelectedSlideId(null);
      setView('library');
    } catch (nextError) {
      setError(nextError);
    } finally {
      setSaving(false);
    }
  }

  async function handleCreateSlide() {
    if (!currentDeck) return;
    setSaving(true);
    setError(null);
    try {
      const slide = await client.createSlide(currentDeck.id, {
        kind: 'problem',
        title: 'Nouvelle slide',
        body: '## Point clé\n\nDécrivez le message principal de cette slide.',
        notes: null
      });
      await refreshCurrentDeck(currentDeck.id, slide.id);
    } catch (nextError) {
      setError(nextError);
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdateSlide(slideId, payload) {
    if (!currentDeck) return;
    setSaving(true);
    setError(null);
    try {
      const slide = await client.updateSlide(currentDeck.id, slideId, payload);
      await refreshCurrentDeck(currentDeck.id, slide.id);
    } catch (nextError) {
      setError(nextError);
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteSlide(slideId) {
    if (!currentDeck) return;
    setSaving(true);
    setError(null);
    try {
      const currentIndex = currentDeck.slides.findIndex((slide) => slide.id === slideId);
      await client.deleteSlide(currentDeck.id, slideId);
      const nextPreferred = currentDeck.slides[currentIndex + 1]?.id || currentDeck.slides[currentIndex - 1]?.id || null;
      await refreshCurrentDeck(currentDeck.id, nextPreferred);
    } catch (nextError) {
      setError(nextError);
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell
      apiMode={client.mode}
      currentDeck={currentDeck}
      decks={decks}
      editorLoading={editorLoading}
      error={error}
      loading={loading}
      onBackToLibrary={() => setView('library')}
      onCreateDeck={handleCreateDeck}
      onCreateSlide={handleCreateSlide}
      onDeleteDeck={handleDeleteDeck}
      onDeleteSlide={handleDeleteSlide}
      onOpenDeck={openDeck}
      onRetry={view === 'library' ? loadDecks : () => selectedDeckId && openDeck(selectedDeckId)}
      onSelectSlide={setSelectedSlideId}
      onUpdateSlide={handleUpdateSlide}
      saving={saving}
      selectedDeckId={selectedDeckId}
      selectedSlide={selectedSlide}
      selectedSlideId={selectedSlideId}
      view={view}
    />
  );
}
