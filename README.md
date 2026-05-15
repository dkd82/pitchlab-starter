# PitchLab — workspace de formation OpenAI Codex

Workspace de départ pour la formation **OpenAI Codex pour développeurs web — parcours PitchLab**.

## Promesse

À la fin du parcours, ce repo contient une vraie application web :
**PitchLab**, un éditeur de pitch decks investor-ready assisté par IA.

- **Backend** Express + SQLite + Zod
- **Frontend** React + Vite + Tailwind (CDN)
- **Assistant IA** OpenAI Responses API avec tool calling
- **Serveur MCP** local pour les données de marché
- **Plugins d'export** Markdown / Reveal.js / JSON
- **Multi-agents** pour générer un deck à partir d'un brief

## Démarrage rapide

```bash
# 1. Installer les deps (workspaces npm)
npm install

# 2. Lancer les tests (le test /health doit passer)
npm test

# 3. Démarrer l'API
npm run dev:api      # http://localhost:3001/health

# 4. Dans un autre terminal, démarrer la UI
npm run dev:web      # http://localhost:5173

# 5. Lancer Codex à la racine du repo
codex
```

> Codex lit automatiquement `AGENTS.md` (philosophie générale) et `.codex/rules/*.md` (règles scopées) à chaque session. Lancez toujours Codex depuis la **racine** du repo.

## Structure

```
pitchlab-starter/
├── AGENTS.md                       ← contrat de travail permanent
├── .codex/
│   ├── config.toml                 ← profils Codex + MCP
│   ├── rules/                      ← règles scopées (TP0)
│   ├── skills/                     ← Skills packagés (TP5)
│   └── commands/                   ← slash commands custom (TP5)
├── apps/
│   ├── api/                        ← Express + SQLite (TP1)
│   ├── web/                        ← React + Vite (TP2)
│   └── mcp/market-intel/           ← serveur MCP (TP6)
├── docs/
│   ├── architecture.md             ← contrats JSON
│   └── definition-of-done.md       ← DoD
└── prompts/                        ← gabarits RECC (TP5)
```

## Pré-requis

- **Node.js ≥ 20** (évitez Node 24+ tant que better-sqlite3 ne suit pas).
- **npm ≥ 10**.
- **Codex CLI** : `npm install -g @openai/codex` puis `codex login`.
- Sous **Windows** : travaillez **hors de OneDrive** pour éviter les locks sur `node_modules`.

## Méthode

Tout prompt non trivial suit **RECC** (Rôle, Exigence, Contexte, Critères). Le mode Codex se choisit selon le risque (Plan / Code / Debug / Review / Agent). Voir `AGENTS.md` section 4 et `prompts/codex-operating-model.md`.

## Variables d'environnement

Créer `apps/api/.env.local` (jamais commité) :

```bash
OPENAI_API_KEY="sk-..."          # optionnel — sans elle, mode dégradé observable
PORT=3001
```

Côté web, créer `apps/web/.env.local` :

```bash
VITE_API_BASE_URL=http://localhost:3001
# Sans cette variable, le frontend tourne en mode démo (mock data).
```
