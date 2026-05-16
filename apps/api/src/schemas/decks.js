import { z } from 'zod';

export const deckIdSchema = z.string().regex(/^deck_[A-Za-z0-9_-]{10}$/);
export const slideIdSchema = z.string().regex(/^sld_[A-Za-z0-9_-]{10}$/);

export const deckParamsSchema = z.object({
  id: deckIdSchema
});

export const slideParamsSchema = z.object({
  id: deckIdSchema,
  slideId: slideIdSchema
});

export const createDeckSchema = z.object({
  title: z.string().trim().min(1).max(120),
  audience: z.string().trim().min(1).max(200),
  style: z.enum(['vc', 'corporate', 'startup', 'social'])
}).strict();

export const createSlideSchema = z.object({
  kind: z.enum(['cover', 'problem', 'solution', 'market', 'product', 'traction', 'team', 'ask', 'quote', 'closing']),
  title: z.string().trim().min(1).max(120),
  body: z.string().min(1),
  notes: z.string().nullable().optional(),
  order: z.number().int().positive().optional()
}).strict();

export const patchSlideSchema = createSlideSchema
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: 'at least one field is required'
  });
