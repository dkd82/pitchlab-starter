import { Router } from 'express';
import { ZodError } from 'zod';
import { createDeckRepo, ApiError } from '../repos/decks.js';
import {
  createDeckSchema,
  createSlideSchema,
  deckParamsSchema,
  patchSlideSchema,
  slideParamsSchema
} from '../schemas/decks.js';

function sendError(res, error) {
  if (error instanceof ZodError) {
    return res.status(400).json({
      error: 'invalid_body',
      message: error.issues[0]?.message || 'Invalid request'
    });
  }

  if (error instanceof ApiError) {
    return res.status(error.status).json({
      error: error.error,
      message: error.message
    });
  }

  return res.status(500).json({
    error: 'internal_error',
    message: 'Unexpected server error'
  });
}

export function createDeckRouter({ db }) {
  const router = Router();
  const deckRepo = createDeckRepo(db);

  router.get('/decks', (_req, res) => {
    try {
      res.status(200).json(deckRepo.listDecks());
    } catch (error) {
      sendError(res, error);
    }
  });

  router.post('/decks', (req, res) => {
    try {
      const body = createDeckSchema.parse(req.body);
      res.status(201).json(deckRepo.createDeck(body));
    } catch (error) {
      sendError(res, error);
    }
  });

  router.get('/decks/:id', (req, res) => {
    try {
      const { id } = deckParamsSchema.parse(req.params);
      res.status(200).json(deckRepo.getDeck(id));
    } catch (error) {
      sendError(res, error);
    }
  });

  router.delete('/decks/:id', (req, res) => {
    try {
      const { id } = deckParamsSchema.parse(req.params);
      deckRepo.deleteDeck(id);
      res.status(204).send();
    } catch (error) {
      sendError(res, error);
    }
  });

  router.post('/decks/:id/slides', (req, res) => {
    try {
      const { id } = deckParamsSchema.parse(req.params);
      const body = createSlideSchema.parse(req.body);
      res.status(201).json(deckRepo.createSlide(id, body));
    } catch (error) {
      sendError(res, error);
    }
  });

  router.patch('/decks/:id/slides/:slideId', (req, res) => {
    try {
      const { id, slideId } = slideParamsSchema.parse(req.params);
      const body = patchSlideSchema.parse(req.body);
      res.status(200).json(deckRepo.patchSlide(id, slideId, body));
    } catch (error) {
      sendError(res, error);
    }
  });

  router.delete('/decks/:id/slides/:slideId', (req, res) => {
    try {
      const { id, slideId } = slideParamsSchema.parse(req.params);
      deckRepo.deleteSlide(id, slideId);
      res.status(204).send();
    } catch (error) {
      sendError(res, error);
    }
  });

  return router;
}
