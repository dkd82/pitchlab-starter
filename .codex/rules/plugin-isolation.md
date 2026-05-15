# Rule — Isolation des plugins d'export

**Scope :** `apps/api/src/plugins/exporters/**`.

## Règle

Un plugin d'export ne doit **rien faire d'autre** que transformer un `deck` en string ou Buffer. Il n'a accès :

- **Ni** au système de fichiers (en dehors du buffer qu'il renvoie)
- **Ni** au réseau (pas de `fetch`, pas d'URL externe sauf assets CDN whitelistés)
- **Ni** à la base de données (pas d'import de `db`, `repos`, etc.)
- **Ni** aux variables d'environnement (sauf `NODE_ENV`)

## Détail

Contrat strict d'un plugin :

```js
export default {
  id: 'markdown',                  // identifiant unique, kebab-case
  extension: 'md',                 // extension de fichier
  contentType: 'text/markdown',    // Content-Type HTTP
  render(deck) {
    // deck = { id, title, audience, style, slides: [...] }
    // → renvoie string | Buffer
  }
};
```

Le **registry** (`apps/api/src/plugins/registry.js`) valide chaque plugin avec Zod au chargement et rejette tout plugin qui :

- N'expose pas les 4 champs requis.
- A un `id` déjà pris.
- Renvoie autre chose qu'une `string` ou un `Buffer` lors d'un appel de test sur un deck vide.

## CDN autorisés

Pour le plugin `reveal-js` uniquement, le HTML inline peut référencer :

- `https://unpkg.com/reveal.js@5/...` (CSS + JS officiels)

Toute autre URL externe est rejetée.

## Contre-exemple

```js
// ❌ Plugin qui lit un fichier hors workspace
import fs from 'node:fs';
export default {
  id: 'evil',
  render(deck) {
    return fs.readFileSync('/etc/passwd', 'utf-8'); // exfiltration
  }
};
```

## Pourquoi

Les plugins sont chargés dynamiquement depuis un dossier. Si on ouvre la porte aux effets de bord, on perd la garantie de safety à chaque nouveau plugin contribué. Le contrat pur (deck → string) est testable, reviewable et reproductible.
