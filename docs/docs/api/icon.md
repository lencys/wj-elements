---
title: 'Icon'
---

import Props from '@ionic-internal/component-api/v1-sk/icon/props.md';
import Events from '@ionic-internal/component-api/v1-sk/icon/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/icon/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/icon/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/icon/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/icon/slots.md';

<head>
  <title>Icon | WebJET Element pre zobrazovanie ikon</title>
  <meta
    name="description"
    content="Tento komponent poskytuje jednoduchý spôsob zobrazenia ikon zo sady SVG obrázkov, pričom umožňuje rôzne možnosti prispôsobenia. WebJET Elements využíva sadu ikon Tabler."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Tento komponent poskytuje jednoduchý spôsob zobrazenia ikon zo sady SVG obrázkov, pričom umožňuje rôzne možnosti prispôsobenia. WebJET Elements využíva sadu ikon Tabler. Zoznam všetkých dostupných ikon nájdete na [tabler-icons.io](https://tabler-icons.io/).

## Základné použitie

Ukážka zobrazuje použitie ikony v najjednoduchšej podobe, teda ako samostatný vizuálny prvok s predvoleným menom.

import Basic from '@site/static/usage/v1/icon/basic/index.md';

<Basic />

## Štýl Outline / Filled

Ukážka porovnáva outline a filled varianty tej istej ikony, aby bolo ľahšie vybrať vhodný štýl pre konkrétny kontext.

import Styles from '@site/static/usage/v1/icon/style/index.md';

<Styles />

## Custom

Ukážka mení veľkosť, farbu a hrúbku čiary ikony `check` pomocou CSS a `::part(svg)`.

import Custom from '@site/static/usage/v1/icon/custom/index.md';

<Custom />

## Zdroje SVG

Adresa v `src` má prednosť pred `name`. Relatívnu cestu bez prípony zapíšte ako `./logo`. Samotné `src="logo"` ponechá výber podľa `name`. Komponent prijíma relatívnu adresu, HTTP(S), `blob:` alebo `data:image/svg+xml` (UTF-8, percentové kódovanie alebo Base64). Rovnaké protokoly platia pre URL z alternatívnej knižnice.

```js
import { registerIconLibrary } from 'wj-elements';

registerIconLibrary('project', {
  resolver: (name, style) => `/icons/${style}/${name}.svg`,
});
```

```html
<wje-icon library="project" name="star" filled label="Obľúbené"></wje-icon>
```

Resolver dostane názov `star` a variant `filled`. Bez atribútu `filled` dostane `outline`. Komponent načíta ikonu pri vstupe do viditeľnej oblasti a zobrazí len vyčistené statické SVG. Použite tvary, cesty a lokálne odkazy na definície v tom istom SVG. Animácie, HTML, vložené štýly a odkazy na externé zdroje sa odstránia. Pri nepovolenej adrese alebo neúspešnom načítaní zostane ikona prázdna.

Zdroje a resolvery vyberá aplikácia. Ak názov prichádza z API, priraďte ho k známej ikone a domény pre načítanie obmedzte v CSP cez `connect-src`. Externý server musí povoliť čítanie cez CORS.

## Kedy použiť

Použite `wje-icon` na zobrazenie obsahu, ktorý zlepšuje čitateľnosť, skenovateľnosť alebo kontext informácií.

## Kedy nepoužiť

Nepoužívajte ho ako náhradu za štruktúrované dáta tam, kde je potrebná presná interakcia.

## Prístupnosť

Doplňte alternatívny text pre obrázky, čitateľné kontrasty a textové ekvivalenty pre ikony bez popisu.

## Odporúčané postupy

- Komprimujte médiá a používajte lazy loading pri veľkých zoznamoch.
- Pri kartách a zoznamoch držte konzistentné informačné priority.
- Neopakujte rovnakú informáciu súčasne textom aj ikonou bez pridanej hodnoty.

## Atribúty a vlastnosti

<Props />

## Udalosti

<Events />

## Metódy

<Methods />

## CSS tieňové časti

<Parts />

## CSS vlastné premenné

<CustomProps />

## Sloty

<Slots />
