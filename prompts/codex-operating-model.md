# Codex — Operating model PitchLab

> Comment l'équipe utilise Codex au quotidien. À actualiser au fil des sessions.

## 1. Toujours : RECC

Tout prompt non trivial suit **Rôle / Exigence / Contexte / Critères**. Sans RECC, Codex devine — et amplifie le flou.

## 2. Choisir le mode selon le risque

| Risque                                       | Mode dominant | Pourquoi                                      |
|----------------------------------------------|---------------|-----------------------------------------------|
| Spec floue, grosse feature, refactor         | **Plan**      | Pas d'écriture, on aligne d'abord.            |
| Changement localisé déjà cadré               | **Code**      | Vitesse, le plan est implicite.               |
| Échec test/build/runtime                     | **Debug**     | On part de la sortie d'erreur, pas du code.   |
| Avant merge / livraison                      | **Review**    | Regard externe non aveuglé par l'auteur.      |
| Tâches longues, parallèles, multi-périmètres | **Agent**     | Subagents disjoints, contrats explicites.     |

> Toujours commencer en **Plan** si la tâche fait > ~30 lignes de diff prévues.

## 3. Hiérarchie de cadrage

```
AGENTS.md   ← philosophie, stable, ≤ 200 lignes utiles
   │
   ├── .codex/rules/    ← règles scopées, multiples, évolutives
   ├── .codex/skills/   ← comportements packagés (TP5)
   ├── .codex/commands/ ← slash commands custom (TP5)
   └── prompts/         ← gabarits RECC réutilisables (ce dossier)
```

Quand une review révèle un piège récurrent → **créer une Rule** plutôt que d'élargir AGENTS.md.
Quand vous redonnez 3 fois le même cadrage → **packager un Skill**.

## 4. Subagents (TP7)

Un subagent a :
- Un **rôle précis** (Researcher / Copywriter / Designer / Reviewer).
- Un **périmètre fichier strict** (chemins autorisés listés en début de prompt).
- Un **contrat d'entrée/sortie** (où il lit, où il écrit son artefact).
- Un **critère d'arrêt** (signale et s'arrête si périmètre dépassé).

## 5. Sécurité par défaut

- Tools IA = **read-only** (cf. Rule `ai-tool-safety.md`).
- Plugins d'export = isolés (cf. Rule `plugin-isolation.md`).
- Contenu utilisateur passé à l'IA = encadré (cf. Rule `prompt-injection.md`).
- Aucun secret commité — `OPENAI_API_KEY` côté API uniquement, jamais côté web.

## 6. Slash commands recommandées

- `/draft-vc <Nom>` — génère un deck VC complet via le Skill `pitch-vc-classic` (TP5).
- `/critique-deck <id>` — review IA d'un deck existant (TP5).
- Voir `.codex/commands/` pour les définitions.

## 7. Anti-patterns à bannir

- `--no-verify` pour passer un hook git → corriger la cause, pas le contrôle.
- Mode Code direct sur une spec floue → repasser en Plan.
- Subagent sans périmètre fichier explicite → il finit par marcher sur les autres.
- Plugin qui accède à la DB ou au réseau → Rule violée.
- Tool IA qui écrit en base → Rule violée.

## 8. Cadence recommandée par TP

`RECC → Plan → Code → Tests → Review → (Debug si nécessaire) → Docs → Démo navigateur`

La démo navigateur n'est pas optionnelle : ce qu'on ne peut pas montrer n'est pas livré.
