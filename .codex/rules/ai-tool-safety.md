# Rule — Sécurité des tools exposés à l'IA

**Scope :** `apps/api/src/ai/**`, tout fichier qui déclare ou exécute un tool consommé par le modèle.

## Règle

Tout tool exposé à l'assistant IA est **strictement read-only**. Aucun INSERT, UPDATE, DELETE ni écriture de fichier ne doit se produire pendant l'exécution d'un tool, quelles que soient les entrées du modèle.

## Détail

- Les tools acceptent et renvoient du JSON validé par Zod en entrée **et** en sortie.
- Un tool doit avoir un **timeout dur** (≤ 3 secondes) et un fallback explicite si la donnée n'est pas disponible.
- Le résultat d'un tool ne doit jamais excéder ~2 KB (sinon : tronquer ou paginer).
- Aucun secret (clés API, tokens) n'est inclus dans une réponse de tool.
- Toute trace de tool call est renvoyée au frontend pour affichage (transparence) : `{ name, args, result }`.

## Contre-exemple

```js
// ❌ Tool qui écrit en base
export const tools = {
  bump_deck_view_count: {
    schema: z.object({ deckId: z.string() }),
    run({ deckId }) {
      db.prepare('UPDATE decks SET views = views + 1 WHERE id = ?').run(deckId);
      return { ok: true };
    }
  }
};
```

## Bonne version

```js
// ✅ Tool en lecture seule, timeout, validation
export const tools = {
  get_deck_summary: {
    schema: z.object({ deckId: z.string().startsWith('deck_') }),
    async run({ deckId }) {
      return await withTimeout(3000, async () => {
        const deck = await deckRepo.findById(deckId);
        if (!deck) return { error: 'not_found' };
        return { title: deck.title, slideCount: deck.slides.length };
      });
    }
  }
};
```

## Vérification

Un test Vitest dédié (`apps/api/tests/ai-tool-readonly.test.js`) compte les requêtes d'écriture SQLite pendant un appel à `/decks/:id/assistant/draft` : la valeur attendue est `0`.

## Pourquoi

Si un tool peut écrire, l'IA peut être instrumentalisée par prompt injection pour modifier la base. Garder les tools en lecture seule réduit la surface d'attaque à zéro pour ce vecteur.
