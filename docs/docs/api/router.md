---
title: 'Router'
---

import Methods from '@wje-internal/component-api/v1-sk/router/methods.md';
import EncapsulationPill from '@components/page/api/EncapsulationPill';

<head>
  <title>Router | Navigácia medzi stránkami</title>
  <meta name="description" content="Komponent wje-router prepája adresy v prehliadači s komponentmi stránok a podporuje vnorené trasy aj načítanie modulov na požiadanie." />
</head>

<EncapsulationPill type="shadow" />

`wje-router` sleduje adresu a históriu prehliadača. Zo zoznamu [trás](route.md) vyberie stránku a zobrazí ju v [Router Outlet](router-outlet.md). Pre jednu aplikáciu použite jeden router.

## Základné použitie

Kliknite na [odkaz](router-link.md) **Member profile**. Router dosadí hodnotu `42` z atribútu `param-id` do cesty `/team/:id`. Komponent `team-member` prečíta identifikátor z `this.$route.params.id` a zobrazí ho namiesto prehľadu tímu. Odkaz **Team** vráti do toho istého priestoru komponent `team-home`.

Ukážka používa ako `root` adresu vloženej stránky. Kód na skopírovanie počíta s aplikáciou v koreni webu `/` a načítaným balíkom WJ Elements.

import BasicExample from '@site/static/usage/v1/router/basic/index.md';

<BasicExample />

Router používa `pushState`. Nastavte server tak, aby aj pri priamom otvorení `/team/42` vrátil vstupnú stránku aplikácie. Ak má aplikácia vlastnú základnú cestu, nastavte atribút `root` na `wje-router`. Atribút `outlet` umožňuje vybrať iný cieľ pomocou CSS selektora.

## Metódy

<Methods />
