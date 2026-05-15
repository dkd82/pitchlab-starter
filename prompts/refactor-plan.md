# Prompt — Plan de refactor (mode Plan)

> Pour tout refactor qui touche > 1 fichier ou modifie un comportement métier.

---

**Rôle.** Architecte logiciel chargé d'un refactor **sans régression visible**.

**Exigence.** Plan en 5 étapes :
1. **Caractériser** — tests à écrire AVANT toute modification, qui figent le comportement actuel.
2. **Extraire** — quelle logique est extraite, où, sous quelle signature.
3. **Comparer** — comment prouver que les contrats publics (API + UI) sont inchangés.
4. **Documenter** — ADR court sous `docs/adr/<NNNN>-<slug>.md`.
5. **Critère d'arrêt** — quand on s'arrête si le ROI devient négatif.

**Contexte.**
- Cible du refactor : <NOM_DE_FICHIER ou MODULE>.
- Tests existants : <RÉFÉRENCER>.
- Référentiel : `AGENTS.md`, Rules applicables.

**Critères.**
- Pas de code dans ce plan.
- Pas de changement de contrat JSON (sinon : ce n'est pas un refactor).
- 60 lignes max.
- Identifier explicitement **ce qu'on refuse de toucher** dans ce refactor.
