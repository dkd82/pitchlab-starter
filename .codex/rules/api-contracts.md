# Rule — Contrats API

**Scope :** `apps/api/src/routes/**`, `apps/api/src/server.js`, `docs/architecture.md`.

## Règle

Toute route doit valider son **body**, ses **query params** et ses **path params** avec un schéma Zod **avant** d'atteindre la logique métier. Tout payload de réponse doit correspondre exactement aux contrats documentés dans `docs/architecture.md`.

## Détail

- Les erreurs renvoient `{ "error": "<code>", "message": "<human-readable>" }` avec un statut HTTP cohérent (400 validation, 404 introuvable, 409 conflit, 500 inattendu).
- Les statuts HTTP suivent la convention REST : `201` à la création, `204` à la suppression sans corps, `200` sinon.
- Les identifiants suivent le format `<prefixe>_<nanoid>` : `deck_`, `sld_`, `exp_`.
- Le champ `order` d'une slide est strictement positif et unique par deck (vérifié en base).

## Contre-exemple à bannir

```js
// ❌ Pas de validation, body utilisé brut
app.post('/decks', (req, res) => {
  const { title } = req.body;
  db.insert(title);
  res.json({ ok: true });
});
```

## Bonne version

```js
// ✅ Validation Zod + erreur structurée + statut explicite
const DeckCreate = z.object({
  title: z.string().min(1).max(120),
  audience: z.string().min(1).max(200),
  style: z.enum(['vc', 'corporate', 'startup', 'social'])
});

app.post('/decks', (req, res) => {
  const parsed = DeckCreate.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: 'invalid_body',
      message: parsed.error.issues[0].message
    });
  }
  const deck = deckRepo.create(parsed.data);
  res.status(201).json(deck);
});
```

## Pourquoi

Le frontend, l'assistant IA et les plugins d'export s'appuient sur ces contrats. Une dérive silencieuse côté API casse simultanément la UI, les tests, les exports et les tool calls — débogage très coûteux.
