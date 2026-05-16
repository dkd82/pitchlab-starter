const initialDecks = [
  {
    id: 'deck_demo000001',
    title: 'PitchLab Demo VC',
    audience: 'Seed investors',
    style: 'vc',
    createdAt: '2026-05-15T10:00:00.000Z',
    slides: [
      {
        id: 'sld_demo000001',
        deckId: 'deck_demo000001',
        kind: 'cover',
        title: 'PitchLab Demo VC',
        body: '# PitchLab Demo VC\n\nInvestor-ready deck authoring.',
        notes: 'Open with product vision.',
        order: 1
      },
      {
        id: 'sld_demo000002',
        deckId: 'deck_demo000001',
        kind: 'problem',
        title: 'Deck creation is too slow',
        body: 'Founders lose hours turning raw strategy into a crisp investor story.',
        notes: null,
        order: 2
      }
    ]
  },
  {
    id: 'deck_demo000002',
    title: 'Board Q1',
    audience: 'Corporate board',
    style: 'corporate',
    createdAt: '2026-05-15T11:00:00.000Z',
    slides: [
      {
        id: 'sld_demo000003',
        deckId: 'deck_demo000002',
        kind: 'cover',
        title: 'Board Q1',
        body: '# Board Q1\n\nQuarterly operating review.',
        notes: 'Keep the tone concise and factual.',
        order: 1
      }
    ]
  },
  {
    id: 'deck_demo000003',
    title: 'ONG ImpactCare',
    audience: 'Impact donors',
    style: 'social',
    createdAt: '2026-05-15T12:00:00.000Z',
    slides: [
      {
        id: 'sld_demo000004',
        deckId: 'deck_demo000003',
        kind: 'ask',
        title: 'Funding ask',
        body: 'We are seeking support to expand regional care programs and field operations.',
        notes: null,
        order: 1
      }
    ]
  }
];

let deckCounter = 4;
let slideCounter = 5;

function clone(value) {
  return structuredClone(value);
}

function wait() {
  return new Promise((resolve) => {
    window.setTimeout(resolve, 120);
  });
}

function notFound(message) {
  return { status: 404, error: 'not_found', message };
}

function createId(prefix, counter) {
  return `${prefix}_${String(counter).padStart(10, '0')}`;
}

function sortSlides(deck) {
  deck.slides.sort((a, b) => a.order - b.order);
}

function compactOrders(deck) {
  sortSlides(deck);
  deck.slides.forEach((slide, index) => {
    slide.order = index + 1;
  });
}

function withoutSlides(deck) {
  return {
    id: deck.id,
    title: deck.title,
    audience: deck.audience,
    style: deck.style,
    createdAt: deck.createdAt
  };
}

function moveSlide(deck, slideId, nextOrder) {
  const slide = deck.slides.find((item) => item.id === slideId);
  deck.slides = deck.slides.filter((item) => item.id !== slideId);
  deck.slides.splice(nextOrder - 1, 0, slide);
  compactOrders(deck);
}

export function createMockApi() {
  const decks = clone(initialDecks);

  function findDeck(deckId) {
    const deck = decks.find((item) => item.id === deckId);
    if (!deck) throw notFound('Deck not found');
    return deck;
  }

  return {
    mode: 'demo',

    async listDecks() {
      await wait();
      return clone(decks.map(withoutSlides).sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
    },

    async createDeck(payload) {
      await wait();
      const deck = {
        id: createId('deck', deckCounter++),
        title: payload.title,
        audience: payload.audience,
        style: payload.style,
        createdAt: new Date().toISOString(),
        slides: []
      };
      decks.push(deck);
      return clone(deck);
    },

    async getDeck(deckId) {
      await wait();
      const deck = findDeck(deckId);
      sortSlides(deck);
      return clone(deck);
    },

    async deleteDeck(deckId) {
      await wait();
      const index = decks.findIndex((deck) => deck.id === deckId);
      if (index === -1) throw notFound('Deck not found');
      decks.splice(index, 1);
      return null;
    },

    async createSlide(deckId, payload) {
      await wait();
      const deck = findDeck(deckId);
      const order = payload.order || deck.slides.length + 1;
      const slide = {
        id: createId('sld', slideCounter++),
        deckId,
        kind: payload.kind,
        title: payload.title,
        body: payload.body,
        notes: payload.notes ?? null,
        order: deck.slides.length + 1
      };
      deck.slides.push(slide);
      moveSlide(deck, slide.id, Math.min(order, deck.slides.length));
      return clone(deck.slides.find((item) => item.id === slide.id));
    },

    async updateSlide(deckId, slideId, payload) {
      await wait();
      const deck = findDeck(deckId);
      const slide = deck.slides.find((item) => item.id === slideId);
      if (!slide) throw notFound('Slide not found');
      Object.assign(slide, {
        kind: payload.kind ?? slide.kind,
        title: payload.title ?? slide.title,
        body: payload.body ?? slide.body,
        notes: Object.hasOwn(payload, 'notes') ? payload.notes : slide.notes
      });
      if (payload.order && payload.order !== slide.order) {
        moveSlide(deck, slide.id, Math.min(payload.order, deck.slides.length));
      }
      return clone(deck.slides.find((item) => item.id === slide.id));
    },

    async deleteSlide(deckId, slideId) {
      await wait();
      const deck = findDeck(deckId);
      const before = deck.slides.length;
      deck.slides = deck.slides.filter((slide) => slide.id !== slideId);
      if (deck.slides.length === before) throw notFound('Slide not found');
      compactOrders(deck);
      return null;
    }
  };
}
