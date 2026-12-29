---
title: 'Router Link'
---

import Slots from '@wje-internal/component-api/v1-sk/router-link/slots.md';
import EncapsulationPill from '@components/page/api/EncapsulationPill';

<head>
  <title>Router Link | Odkaz na pomenovanú trasu</title>
  <meta name="description" content="Komponent wje-router-link zostaví adresu odkazu podľa názvu trasy a zadaných parametrov." />
</head>

<EncapsulationPill type="shadow" />

`wje-router-link` prepája odkaz s pomenovanou [trasou](route.md). Do predvoleného slotu vložte prvok `a` s výstižným textom. [Router](router.md) mu doplní `href` a pri aktívnej trase pridá triedu `active` na `wje-router-link`.

## Odkaz na detail

```html
<wje-router-link route="member" param-id="42">
  <a>Profil člena tímu</a>
</wje-router-link>
```

Pri trase s názvom `member` a cestou `/team/:id` doplní `param-id` hodnotu za `:id`. Výsledný odkaz vedie na `/team/42`. Ďalšie parametre dopytu môžete pridať cez atribúty `query-*`, napríklad `query-tab="projects"`.

## Sloty

<Slots />
