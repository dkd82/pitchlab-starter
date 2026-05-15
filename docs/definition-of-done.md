# Definition of Done (DoD) — PitchLab

Un changement n'est pas "fait" tant que **tous** les points suivants ne sont pas vrais.

## Code

- [ ] Le diff est cohérent avec le plan validé en mode Plan (pas d'ajout opportuniste).
- [ ] Pas de `console.log` livré (utiliser un logger minimal ou pas de log).
- [ ] Pas de TODO sans owner ni date.
- [ ] Pas de secret en clair (cf. `.gitignore` et variables d'environnement).
- [ ] Les Rules applicables ont été lues (cf. `.codex/rules/`).

## Tests

- [ ] `npm test --workspace apps/api` passe.
- [ ] Au moins 1 test couvre le comportement modifié.
- [ ] Si une régression a été détectée pendant le développement → 1 test régression ajouté.

## Build & démo

- [ ] `npm run build --workspace apps/web` réussit sans warning bloquant.
- [ ] L'écran impacté reste utilisable en mode démo (sans backend si applicable).
- [ ] Le scénario de démo (cf. TP8) marche encore de bout en bout.

## Docs & contrats

- [ ] Tout contrat JSON modifié est documenté dans `docs/architecture.md`.
- [ ] Toute nouvelle Rule est créée sous `.codex/rules/` avec scope explicite.
- [ ] Tout nouveau Skill ou plugin est documenté en 1 paragraphe.

## Sécurité

- [ ] Aucun tool exposé à l'IA n'écrit en base (cf. `.codex/rules/ai-tool-safety.md`).
- [ ] Aucun appel à `OPENAI_API_KEY` côté frontend.
- [ ] Un plugin d'export ne lit ni n'écrit hors workspace (cf. `.codex/rules/plugin-isolation.md`).
- [ ] Les inputs utilisateur passés à l'IA sont encadrés (cf. `.codex/rules/prompt-injection.md`).

## Hygiène git

- [ ] Pas de `--no-verify` sur les commits/pushes.
- [ ] La branche est rebasée ou à jour avec `main`.
- [ ] Le message de commit explique le **pourquoi**, pas le quoi.

## Revue Codex

- [ ] Une session `codex --profile review` a été lancée avant le merge.
- [ ] Le verdict est `MERGE` ou `RÉSERVE` (jamais `BLOQUÉ` au merge).
- [ ] Le résumé de risques restants est attaché au PR.
