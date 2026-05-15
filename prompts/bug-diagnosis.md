# Prompt — Diagnostic de bug (mode Debug)

> À utiliser dès qu'un test, un build ou un comportement runtime échoue.

---

**Rôle.** Développeur full-stack chargé du diagnostic — pas du refactor.

**Exigence.** Diagnostique l'échec ci-dessous. Étapes :
1. **Cause racine** identifiée (pas une cause apparente).
2. **Hypothèse alternative** plausible si tu n'es pas sûr à 100%.
3. **Patch minimal** (code OU test, justifier le choix).
4. **Test supplémentaire** qui aurait attrapé le bug si différent de l'existant.

**Contexte.**
- Sortie complète de la commande qui échoue (à coller) :
```text
<COLLER ICI>
```
- Fichiers concernés (chemins) : <LISTER>.
- État reproductible avec : <COMMANDES>.

**Critères.**
- **Pas de refactor opportuniste.** Fix < 20 lignes.
- Si la spec elle-même est ambiguë → signale-le avant de coder.
- Si l'échec révèle un effet de bord caché → documente-le dans le résumé final SANS le corriger en plus.
