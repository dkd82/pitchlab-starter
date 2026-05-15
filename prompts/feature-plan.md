# Prompt — Plan d'une feature (mode Plan)

> Pour toute feature > ~30 lignes de diff ou qui touche plusieurs fichiers.
> Lancer `codex --profile plan` avant de coller ce prompt.

---

**Rôle.** Architecte logiciel sur PitchLab.

**Exigence.** Plan d'implémentation pour la feature « **<NOM_FEATURE>** ». Plan attendu :
1. Ordre des étapes (numérotées, atomiques).
2. Fichiers à créer / modifier (chemins exacts).
3. Schémas Zod ou DB précis si applicables.
4. Tests à écrire (au moins 1 happy path + 1 erreur).
5. Risques identifiés et hypothèses à valider.

**Contexte.**
- État actuel : <ÉTAT — ex : TP3 livré>.
- Référentiels : `AGENTS.md`, `docs/architecture.md`, Rules applicables.
- Stack : Express + better-sqlite3 + zod + Vitest côté API ; React + Vite + Tailwind CDN côté web.

**Critères.**
- Aucun code généré ici.
- 60 lignes max.
- Lister explicitement ce que tu choisis de **ne pas** faire et pourquoi.
- Si une Rule entre en conflit avec la feature : signale-le avant de proposer le plan.
