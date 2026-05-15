# Rule — Accessibilité minimale UI

**Scope :** `apps/web/src/**`.

## Règle

Tout composant interactif doit avoir : un **label associé**, un **focus visible**, un **contraste ≥ AA** (rapport ≥ 4.5:1 pour le texte normal). Le clavier doit pouvoir tout faire ce que la souris fait.

## Détail

- Chaque `<input>` a un `<label htmlFor>` ou un `aria-label` explicite.
- Le focus visible n'est jamais désactivé (`outline: none` interdit sans alternative).
- Les boutons icônes sans texte exposent un `aria-label` parlant.
- Les modals : focus piégé à l'intérieur, fermeture sur `Escape`, retour du focus sur l'élément déclencheur à la fermeture.
- Le rendu markdown utilise `marked` + `DOMPurify` — **jamais** `dangerouslySetInnerHTML` brut.
- Pas de texte uniquement par couleur (associer une icône ou un libellé).

## Contre-exemple

```jsx
// ❌ Input sans label, bouton icône muet
<input type="text" placeholder="Titre" />
<button onClick={save}><SaveIcon /></button>
```

## Bonne version

```jsx
// ✅ Label associé, bouton icône avec aria-label
<label htmlFor="deck-title" className="block text-sm font-medium">Titre du deck</label>
<input id="deck-title" type="text" />

<button onClick={save} aria-label="Enregistrer le deck">
  <SaveIcon aria-hidden="true" />
</button>
```

## Vérification

À chaque PR touchant `apps/web/`, faire passer en mode Review et demander explicitement : « audit a11y des composants modifiés vs cette Rule ».

## Pourquoi

PitchLab vise des utilisateurs en clientèle (pitch, exec board) qui peuvent inclure des personnes en situation de handicap moteur ou visuel. Une démo qui ne tient pas au clavier est une démo qui n'est pas démontrable.
