# AGENTS.md — PitchLab

> Fichier de contexte permanent lu automatiquement par OpenAI Codex à chaque session.
> Toute règle ici s'applique à **tous** les prompts de tous les TPs.
> Pour les règles plus fines / scopées à un dossier, voir `.codex/rules/`.

## 1. Mission produit

**PitchLab** est un éditeur de pitch decks investor-ready assisté par IA.
L'application doit permettre, depuis un navigateur :

1. Créer un deck (titre, audience, style : VC / Corporate / Startup / Social-Impact).
2. Lister les decks et leurs métadonnées (Library).
3. Éditer le deck : ajouter / réordonner / modifier des slides (sidebar + canvas markdown + preview live).
4. Obtenir un co-auteur IA via tool calling (générer une slide, améliorer une slide, critiquer le deck).
5. Exporter le deck via un système de plugins (Markdown, Reveal.js, JSON).

> **Règle d'or** : si un changement ne renforce pas un de ces 5 parcours visibles,
> il est hors trajectoire et doit être justifié.

## 2. Stack imposée

| Couche       | Techno                                | Localisation              |
|--------------|---------------------------------------|---------------------------|
| Backend API  | Node.js 20 + Express 4 + better-sqlite3 | `apps/api/`             |
| Frontend     | React 18 + Vite 5                     | `apps/web/`               |
| Base de données | SQLite locale (`apps/api/data/pitchlab.db`) | `apps/api/data/` |
| Assistant IA | OpenAI Responses API + tool calling   | `apps/api/src/ai/`        |
| Serveur MCP  | @modelcontextprotocol/sdk (stdio)     | `apps/mcp/market-intel/`  |
| Plugins      | Loader dynamique + contrat Zod        | `apps/api/src/plugins/`   |
| Tests API    | Vitest + supertest                    | `apps/api/tests/`         |
| Lint         | ESLint config par défaut Vite         | racine de chaque app      |

**Interdits** : changer de framework, ajouter TypeScript sans demande explicite,
ajouter une UI library lourde (MUI, Antd). Tailwind autorisé via CDN uniquement.
Pas de Puppeteer ni de runtime headless pour les exports.

## 3. Contrats JSON (à respecter strictement)

```jsonc
// POST /decks (body)
{ "title": "string", "audience": "string", "style": "vc|corporate|startup|social" }

// Deck (réponse)
{ "id": "deck_...", "title": "...", "audience": "...", "style": "...",
  "createdAt": "ISO-8601", "slides": [ /* triées par order croissant */ ] }

// Slide
{ "id": "sld_...", "deckId": "deck_...", "kind": "cover|problem|solution|market|product|traction|team|ask|quote|closing",
  "title": "...", "body": "markdown string", "notes": "string|null",
  "order": 0 }

// POST /decks/:id/assistant/draft (body)
{ "slideId": "sld_...|null", "intent": "generate|improve", "hint": "string|null" }
// → { "recommendation": { "title": "...", "body": "...", "notes": "..." },
//     "toolCalls": [{ "name": "...", "args": {...}, "result": {...} }],
//     "degraded": boolean }

// POST /decks/:id/export?format=<plugin-id>
// → fichier en téléchargement (Content-Type / extension selon plugin).
```

## 4. Modes Codex à utiliser

| Situation                                | Mode dominant | Approval        | Sandbox          |
|------------------------------------------|---------------|-----------------|------------------|
| Spec floue, grosse feature, refactor     | **Plan**      | on-request      | read-only        |
| Changement localisé déjà cadré           | **Code**      | on-request      | workspace-write  |
| Échec test/build/runtime                 | **Debug**     | on-failure      | workspace-write  |
| Avant merge / livraison                  | **Review**    | on-request      | read-only        |
| Tâches longues, parallèles, multi-fichiers | **Agent**   | on-request      | workspace-write  |

> Toujours commencer en **Plan** si la tâche fait plus de ~30 lignes de diff.

## 5. Definition of Done (DoD)

Un changement n'est "fait" que si **tous** les points suivants sont vrais :

- [ ] `npm test --workspace apps/api` passe (au moins 1 test couvre le comportement modifié).
- [ ] `npm run build --workspace apps/web` réussit sans warning bloquant.
- [ ] L'écran impacté reste utilisable en mode démo (sans backend si demandé via `VITE_API_BASE_URL` absent).
- [ ] Le contrat JSON modifié est documenté dans `docs/architecture.md`.
- [ ] Pas de secret commité (cf. `.gitignore`).
- [ ] Les Rules applicables ont été lues et respectées (cf. `.codex/rules/`).
- [ ] Codex a produit un résumé du diff avec **risques restants** explicites.

## 6. Conventions de code

- Indentation 2 espaces, point-virgule obligatoire côté JS.
- Nommage : `camelCase` pour variables/fonctions, `PascalCase` pour composants React, `kebab-case` pour fichiers de routes.
- Pas de `console.log` en code livré (utiliser un logger minimal).
- Erreurs API : toujours `{ "error": "code", "message": "human readable" }` avec status HTTP cohérent.
- Identifiants : `nanoid(10)` avec préfixe métier (`deck_`, `sld_`, `exp_`).

## 7. Sécurité (bornes pour Codex)

- Aucun appel à `OPENAI_API_KEY` côté frontend.
- Aucune écriture en base depuis un tool exposé au modèle (les tools sont **read-only**).
- Pas de `dangerouslySetInnerHTML` côté React. Le rendu markdown passe par `marked` + `DOMPurify`.
- Variables d'environnement uniquement via `.env.local` (jamais commité).
- Un plugin d'export ne doit pas écrire hors workspace ni accéder à la base (cf. `.codex/rules/plugin-isolation.md`).
- Un serveur MCP doit rester read-only sauf besoin explicite et documenté.

## 8. Méthode de prompting : RECC

Tout prompt non trivial doit suivre **RECC** :

- **R**ôle — qui Codex incarne (tech lead, reviewer, debugger, architecte, copywriter…)
- **E**xigence — résultat observable et testable attendu
- **C**ontexte — repo, stack, fichiers, état actuel, hypothèses
- **C**ontraintes & critères — fichiers autorisés, sécurité, tests, build, format final

Voir `prompts/` pour les gabarits réutilisables et `.codex/skills/` pour les Skills packagés.
