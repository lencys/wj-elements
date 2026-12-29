---
title: 'Route'
---

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<head>
  <title>Route | Definícia trasy</title>
  <meta name="description" content="Priraďte cestu a názov trasy ku komponentu stránky pomocou wje-route." />
</head>

<EncapsulationPill type="shadow" />

`wje-route` patrí do [Routera](router.md). Atribút `name` identifikuje trasu pri navigácii, `path` určuje cestu v URL a `component` vyberá komponent, ktorý sa zobrazí v [Router Outlet](router-outlet.md).

## Cesta s parametrom

```html
<wje-route name="member" path="/team/:id" component="team-member"></wje-route>
```

Pri adrese `/team/42` sa zobrazí zaregistrovaný prvok `team-member`. Hodnotu `42` má k dispozícii v `this.$route.params.id`. Ak zadáte namiesto názvu prvku cestu k modulu, napríklad `component="/pages/team-member.js"`, router ho načíta pri vstupe na trasu.

Trasy môžete vnoriť. Relatívna cesta vnoreného prvku nadväzuje na cestu rodiča, kým cesta začínajúca na `/` sa počíta od koreňa.
