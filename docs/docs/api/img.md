---
title: 'Image'
---

import Props from '@ionic-internal/component-api/v1-sk/image/props.md';
import Events from '@ionic-internal/component-api/v1-sk/image/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/image/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/image/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/image/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/image/slots.md';

<head>
  <title>Image Element | Element pre zobrazovanie obrázkov</title>
  <meta
    name="description"
    content="Element Image slúži na zobrazovanie obrázkov. Pridáva obrázkom funkciu lazyload a počas načítavania zobrazuje zástupnú ikonu (loader) v podobe animovaného obrázka."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Element Image slúži na zobrazovanie obrázkov. Pridáva obrázkom funkciu lazyload a počas načítavania zobrazuje zástupnú ikonu (loader) v podobe animovaného obrázka.

Využíva Intersection Observer API, vďaka čomu načítava obrázky iba vtedy, keď sú viditeľné v okne prehliadača. To znižuje sieťové zaťaženie a zlepšuje výkon stránky.

## Vypnutie lazy loadingu

Ak potrebujete obrázok vykresliť okamžite, pridajte atribút `no-lazy` alebo nastavte property `noLazy`. Komponent vtedy nepoužije `IntersectionObserver`, preskočí loader a nastaví reálny `src` hneď pri renderovaní.

```html
<wje-img no-lazy src="/assets/hero.png" alt="Hero image"></wje-img>
```

## Loader a base path

V lazy režime komponent pred načítaním obrázka zobrazí loader. Ak atribút
`loader` nenastavíte, súbor `assets/img/image-loader.gif` sa načíta z base path
knižnice. Pri vlastnom umiestnení adresára `dist/` nastavte base path a nasaďte
aj jeho podadresár `assets`:

```js
import { setBasePath } from 'wj-elements';

setBasePath('/vendor/wj-elements/dist');
```

Predvolený loader sa potom načíta z
`/vendor/wj-elements/dist/assets/img/image-loader.gif`. Explicitná hodnota
atribútu `loader` sa použije bez úpravy, takže môžete zadať aj vlastný asset:

```html
<wje-img
  src="/assets/profile-photo.jpg"
  loader="/assets/loaders/image.gif"
  alt="Profilová fotografia"
></wje-img>
```

Atribút `no-lazy` loader úplne preskočí.

## Basic Usage

Ukážka zobrazuje obrázok v najjednoduchšom režime, teda bez fallback logiky a doplnkových scenárov.

import Basic from '@site/static/usage/v1/img/basic/index.md';

<Basic />

## Fallout

Atribút `Fallout` určuje akciu, ktorá sa má vykonať v prípade chyby pri načítaní obrázka. Možné hodnoty sú `delete` (odstráni sa obrázok) alebo `log` (vypíše chybu do konzoly).

### Fallout - Delete (odstrániť)

Atribút `fallout` s hodnotou `"delete"` spôsobí odstránenie elementu v prípade, že prišlo k chybe pri načítaní obrázka.

import FalloutDelete from '@site/static/usage/v1/img/fallout-delete/index.md';

<FalloutDelete />

### Fallout - Log

Atribút `fallout` s hodnotou `"log"` spôsobí odstránenie elementu v prípade, že prišlo k chybe pri načítaní obrázka.

import FalloutLog from '@site/static/usage/v1/img/fallout-log/index.md';

<FalloutLog />


## Kedy použiť

Použite `wje-img` na zobrazenie obsahu, ktorý zlepšuje čitateľnosť, skenovateľnosť alebo kontext informácií.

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
