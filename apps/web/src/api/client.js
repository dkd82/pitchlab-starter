import { createMockApi } from './mock-data.js';

function toApiError(status, body) {
  return {
    status,
    error: body?.error || 'internal_error',
    message: body?.message || 'Une erreur est survenue.'
  };
}

async function request(apiBase, route, options = {}) {
  const response = await fetch(`${apiBase}${route}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  if (response.status === 204) return null;

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    throw toApiError(response.status, body);
  }

  return body;
}

function createHttpApi(apiBase) {
  return {
    mode: 'api',
    listDecks: () => request(apiBase, '/decks'),
    createDeck: (payload) => request(apiBase, '/decks', { method: 'POST', body: payload }),
    getDeck: (deckId) => request(apiBase, `/decks/${deckId}`),
    deleteDeck: (deckId) => request(apiBase, `/decks/${deckId}`, { method: 'DELETE' }),
    createSlide: (deckId, payload) => request(apiBase, `/decks/${deckId}/slides`, { method: 'POST', body: payload }),
    updateSlide: (deckId, slideId, payload) => request(apiBase, `/decks/${deckId}/slides/${slideId}`, { method: 'PATCH', body: payload }),
    deleteSlide: (deckId, slideId) => request(apiBase, `/decks/${deckId}/slides/${slideId}`, { method: 'DELETE' })
  };
}

export function createApiClient() {
  const apiBase = import.meta.env.VITE_API_BASE_URL;
  return apiBase ? createHttpApi(apiBase.replace(/\/$/, '')) : createMockApi();
}
