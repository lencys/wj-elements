---
title: 'Router Outlet'
---

<head>
  <title>Router Outlet | Zobrazenie aktívnej stránky</title>
  <meta name="description" content="Komponent wje-router-outlet zobrazí stránku aktívnej trasy a umožňuje nastaviť prechod medzi stránkami." />
</head>

[Router](router.md) vloží do `wje-router-outlet` komponent aktívnej [trasy](route.md). Pri prechode na inú stránku nahradí pôvodný obsah. Navigáciu, ktorá má zostať viditeľná, umiestnite mimo tohto prvku.

## Prechod medzi stránkami

```html
<wje-router-outlet animation="fade"></wje-router-outlet>
```

Hodnota `fade` postupne zmení priehľadnosť stránok. Knižnica obsahuje aj štýly `slide-fade` a `bounce`. Ak vynecháte atribút `animation`, výmena prebehne bez animácie.
