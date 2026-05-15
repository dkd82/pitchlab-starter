# @pitchlab/mcp-market-intel

Serveur MCP local exposant des données marché mockées à Codex.

**Construit au TP6.** Ce dossier est volontairement quasi-vide — Codex écrira `src/server.js`, `src/tools.js`, `src/resources.js` et `data/seed.json` selon le plan TP6.1.

## Branchement (déjà configuré dans `.codex/config.toml`)

```toml
[mcp_servers.market-intel]
command = "node"
args = ["apps/mcp/market-intel/src/server.js"]
```

## Tools attendus (TP6)

- `get_market_size(industry, region)` → `{ value, currency, unit, source, year }`
- `get_competitor_brief(name)` → `{ name, hq, founded, employees, funding, summary }`
- `list_industries()` → `[ "saas", "robotics", "healthtech", ... ]`

## Resources attendues (TP6)

- `market://industries` — JSON liste des industries
- `market://competitors/{name}` — JSON fiche compétiteur

## Sécurité

Le serveur est **strictement read-only**. Il n'a pas accès à la base PitchLab (`apps/api/data/pitchlab.db`). Voir `.codex/rules/plugin-isolation.md` pour le principe général d'isolation appliqué aussi aux serveurs MCP.

## Données

`data/seed.json` (à créer au TP6) contient 10 industries fictives mais cohérentes + 30 compétiteurs fictifs. Toute donnée est imaginaire — pas de chiffre réel pour éviter de la désinformation.
