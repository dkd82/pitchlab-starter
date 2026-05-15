# Prompt — Feature full-stack (mode Code après Plan validé)

> Après avoir validé le plan en mode Plan, repasser en mode Code et coller ce prompt.

---

**Rôle.** Développeur full-stack senior sur PitchLab.

**Exigence.** Implémente exactement le plan validé pour la feature « **<NOM_FEATURE>** ». À la fin :
- `npm test --workspace apps/api` passe.
- `npm run build --workspace apps/web` passe.
- La feature est démontrable dans le navigateur (golden path + au moins 1 cas d'erreur).
- Résumé final avec **risques restants explicites**.

**Contexte.**
- Plan validé : <COLLER LE PLAN ou référence>.
- Fichiers autorisés : <LISTER LES CHEMINS — ex : apps/api/src/routes/decks.js, apps/web/src/components/Library.jsx>.
- Référentiels : `AGENTS.md`, Rules applicables.

**Critères.**
- Ne sors pas des fichiers autorisés.
- Pas de console.log livré.
- Erreurs API au format `{ error, message }`.
- Si une partie du plan révèle un blocage technique → tu t'arrêtes et tu signales (ne tente pas de contourner).
