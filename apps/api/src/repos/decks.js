import { nanoid } from 'nanoid';

const orderOffset = 1000000;

export class ApiError extends Error {
  constructor(status, error, message) {
    super(message);
    this.status = status;
    this.error = error;
  }
}

function createId(prefix) {
  return `${prefix}_${nanoid(10)}`;
}

function toDeck(row) {
  return {
    id: row.id,
    title: row.title,
    audience: row.audience,
    style: row.style,
    createdAt: row.created_at
  };
}

function toSlide(row) {
  return {
    id: row.id,
    deckId: row.deck_id,
    kind: row.kind,
    title: row.title,
    body: row.body,
    notes: row.notes,
    order: row.slide_order
  };
}

export function createDeckRepo(db) {
  const findDeckRow = db.prepare('SELECT * FROM decks WHERE id = ?');
  const findSlideRow = db.prepare('SELECT * FROM slides WHERE deck_id = ? AND id = ?');
  const listDeckRows = db.prepare('SELECT * FROM decks ORDER BY created_at DESC, id DESC');
  const insertDeck = db.prepare(`
    INSERT INTO decks (id, title, audience, style, created_at)
    VALUES (@id, @title, @audience, @style, @createdAt)
  `);
  const deleteDeckById = db.prepare('DELETE FROM decks WHERE id = ?');
  const listSlideRows = db.prepare('SELECT * FROM slides WHERE deck_id = ? ORDER BY slide_order ASC');
  const insertSlideRow = db.prepare(`
    INSERT INTO slides (id, deck_id, kind, title, body, notes, slide_order)
    VALUES (@id, @deckId, @kind, @title, @body, @notes, @order)
  `);
  const updateSlideRow = db.prepare(`
    UPDATE slides
    SET kind = @kind, title = @title, body = @body, notes = @notes, slide_order = @order
    WHERE id = @id AND deck_id = @deckId
  `);
  const setSlideOrder = db.prepare('UPDATE slides SET slide_order = ? WHERE id = ? AND deck_id = ?');
  const deleteSlideById = db.prepare('DELETE FROM slides WHERE id = ? AND deck_id = ?');

  function ensureDeck(deckId) {
    const deck = findDeckRow.get(deckId);
    if (!deck) {
      throw new ApiError(404, 'not_found', 'Deck not found');
    }
    return deck;
  }

  function getSlideOrThrow(deckId, slideId) {
    const slide = findSlideRow.get(deckId, slideId);
    if (!slide) {
      throw new ApiError(404, 'not_found', 'Slide not found');
    }
    return slide;
  }

  function rewriteOrders(deckId, slideIds) {
    for (const slideId of slideIds) {
      const current = findSlideRow.get(deckId, slideId);
      setSlideOrder.run(current.slide_order + orderOffset, slideId, deckId);
    }

    slideIds.forEach((slideId, index) => {
      setSlideOrder.run(index + 1, slideId, deckId);
    });
  }

  function hydrateDeck(row) {
    return {
      ...toDeck(row),
      slides: listSlideRows.all(row.id).map(toSlide)
    };
  }

  const createSlideTx = db.transaction((deckId, payload) => {
    ensureDeck(deckId);
    const slides = listSlideRows.all(deckId);
    const requestedOrder = payload.order ?? slides.length + 1;
    if (requestedOrder > slides.length + 1) {
      throw new ApiError(400, 'invalid_body', 'order must be between 1 and slide count + 1');
    }

    const id = createId('sld');
    insertSlideRow.run({
      id,
      deckId,
      kind: payload.kind,
      title: payload.title,
      body: payload.body,
      notes: payload.notes ?? null,
      order: slides.length + 1
    });

    const orderedIds = slides.map((slide) => slide.id);
    orderedIds.splice(requestedOrder - 1, 0, id);
    rewriteOrders(deckId, orderedIds);

    return getSlideOrThrow(deckId, id);
  });

  const patchSlideTx = db.transaction((deckId, slideId, payload) => {
    ensureDeck(deckId);
    const current = getSlideOrThrow(deckId, slideId);
    const slides = listSlideRows.all(deckId);
    const next = {
      id: slideId,
      deckId,
      kind: payload.kind ?? current.kind,
      title: payload.title ?? current.title,
      body: payload.body ?? current.body,
      notes: Object.hasOwn(payload, 'notes') ? payload.notes : current.notes,
      order: current.slide_order
    };

    updateSlideRow.run(next);

    if (payload.order !== undefined && payload.order !== current.slide_order) {
      if (payload.order > slides.length) {
        throw new ApiError(400, 'invalid_body', 'order must be between 1 and slide count');
      }
      const orderedIds = slides.map((slide) => slide.id).filter((id) => id !== slideId);
      orderedIds.splice(payload.order - 1, 0, slideId);
      rewriteOrders(deckId, orderedIds);
    }

    return getSlideOrThrow(deckId, slideId);
  });

  const deleteSlideTx = db.transaction((deckId, slideId) => {
    ensureDeck(deckId);
    getSlideOrThrow(deckId, slideId);
    deleteSlideById.run(slideId, deckId);
    rewriteOrders(deckId, listSlideRows.all(deckId).map((slide) => slide.id));
  });

  return {
    listDecks() {
      return listDeckRows.all().map(toDeck);
    },

    createDeck(payload) {
      const deck = {
        id: createId('deck'),
        title: payload.title,
        audience: payload.audience,
        style: payload.style,
        createdAt: new Date().toISOString()
      };
      insertDeck.run(deck);
      return { ...deck, slides: [] };
    },

    getDeck(deckId) {
      return hydrateDeck(ensureDeck(deckId));
    },

    deleteDeck(deckId) {
      ensureDeck(deckId);
      deleteDeckById.run(deckId);
    },

    createSlide(deckId, payload) {
      return toSlide(createSlideTx(deckId, payload));
    },

    patchSlide(deckId, slideId, payload) {
      return toSlide(patchSlideTx(deckId, slideId, payload));
    },

    deleteSlide(deckId, slideId) {
      deleteSlideTx(deckId, slideId);
    }
  };
}
