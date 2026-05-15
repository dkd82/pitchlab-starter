# Architecture — PitchLab

## Vue d'ensemble

```
                        ┌─────────────────────────┐
                        │   React + Vite (web)    │
                        │  Library / Editor / UI  │
                        └────────────┬────────────┘
                                     │ HTTP JSON
                                     ▼
                        ┌─────────────────────────┐
                        │  Express API (apps/api) │
                        │  Routes + Zod + SQLite  │
                        └────────┬───────┬────────┘
                                 │       │
              tool calling       │       │  plugin registry
                                 │       │
                  ┌──────────────▼──┐ ┌──▼──────────────┐
                  │  OpenAI Responses│ │   exporters/    │
                  │  + tools (RO)    │ │ markdown · pdf  │
                  └──────────────┬───┘ │ reveal-js · json│
                                 │     └─────────────────┘
                                 │ MCP (stdio)
                                 ▼
                  ┌──────────────────┐
                  │  apps/mcp/       │
                  │  market-intel    │ (mock data JSON)
                  └──────────────────┘
```

## Modèle de données

```jsonc
// Table: decks
{
  "id": "deck_abc123xyz",
  "title": "Pitch Acme Robotics — Seed",
  "audience": "Investisseurs early-stage robotique B2B",
  "style": "vc",                    // vc | corporate | startup | social
  "createdAt": "2026-05-15T10:00:00Z"
}

// Table: slides
{
  "id": "sld_def456",
  "deckId": "deck_abc123xyz",
  "kind": "cover",                  // cover | problem | solution | market | product | traction | team | ask | quote | closing
  "title": "Acme Robotics",
  "body": "## Robots autonomes pour entrepôts...",  // markdown
  "notes": "Insister sur le timing marché",
  "order": 1                        // strictement positif, unique par deck
}

// Table: exports  (TP8 — historique)
{
  "id": "exp_ghi789",
  "deckId": "deck_abc123xyz",
  "format": "reveal-js",
  "createdAt": "2026-05-15T12:30:00Z"
}
```

## Routes API

| Méthode | Route                                  | Description                                                 | Statut |
|---------|----------------------------------------|-------------------------------------------------------------|--------|
| GET     | `/health`                              | Sonde de santé                                              | 200    |
| GET     | `/decks`                               | Liste des decks (sans slides)                               | 200    |
| POST    | `/decks`                               | Créer un deck                                               | 201    |
| GET     | `/decks/:id`                           | Détail d'un deck + slides triées par `order`                | 200/404 |
| DELETE  | `/decks/:id`                           | Supprime un deck et ses slides                              | 204/404 |
| POST    | `/decks/:id/slides`                    | Ajouter une slide                                           | 201    |
| PATCH   | `/decks/:id/slides/:slideId`           | Modifier une slide (partiel)                                | 200/404 |
| DELETE  | `/decks/:id/slides/:slideId`           | Supprimer une slide                                         | 204/404 |
| POST    | `/decks/:id/assistant/draft`           | Générer/améliorer une slide (TP4)                           | 200    |
| POST    | `/decks/:id/assistant/critique`        | Revue IA d'un deck (TP4)                                    | 200    |
| POST    | `/decks/:id/export?format=<plugin-id>` | Export via plugin (TP8)                                     | 200    |

## Format d'erreur

```jsonc
{ "error": "invalid_body", "message": "title is required" }
```

Codes utilisés : `invalid_body`, `not_found`, `conflict`, `internal_error`, `degraded` (fallback IA observable).

## Layouts de slides (TP7 — Designer)

Liste close de layouts autorisés (la slide stocke `kind` ; le layout est suggéré côté UI par le subagent Designer dans `data/notes/<deckId>/layout.json`) :

- `cover` — titre + sous-titre + logo
- `two-column` — texte gauche, visuel droit
- `big-number` — un chiffre central + contexte
- `quote` — citation + auteur
- `full-image` — visuel pleine page + caption
- `bullet-list` — 3 à 5 points (par défaut)

## Mode démo (sans backend)

Si `VITE_API_BASE_URL` est absent côté frontend, l'app utilise un **mock data** en mémoire avec 3 decks d'exemple. Cela rend la UI démontrable sans backend (utile pour les TP2 et TP8).

## Variables d'environnement

| Variable           | Côté    | Rôle                                                 |
|--------------------|---------|------------------------------------------------------|
| `OPENAI_API_KEY`   | API     | Active l'assistant IA. Absent → fallback déterministe. |
| `PORT`             | API     | Port HTTP (3001 par défaut).                         |
| `VITE_API_BASE_URL`| Web     | URL de l'API. Absent → mode démo (mock data).        |
