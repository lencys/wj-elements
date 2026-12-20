---
title: 'Option'
---

import Props from '@ionic-internal/component-api/v1-sk/option/props.md';
import Events from '@ionic-internal/component-api/v1-sk/option/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/option/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/option/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/option/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/option/slots.md';

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Stránka pre `wje-option` bola automaticky doplnená, aby dokumentácia pokrývala aktuálnu verziu komponentov.
Detailné návody na použitie a odporúčania doplníme v ďalšej obsahovej fáze.

## Dlhý text a slot end

`wje-option` rozkladá obsah do gridu, aby sa dlhé texty nezrážali s akciami vloženými do `slot="end"`. Textový slot má `min-width: 0` a zalamuje dlhé hodnoty, zatiaľ čo `end` slot ostáva zarovnaný na konci položky.

```html
<wje-option value="archive">
  Veľmi dlhý názov možnosti, ktorý sa môže v zozname zalomiť bez prekrytia akcie.
  <wje-button slot="end" fill="link" only-icon>
    <wje-icon name="dots-vertical"></wje-icon>
  </wje-button>
</wje-option>
```


## Kedy použiť

Použite `wje-option`, keď používateľ zadáva hodnotu, vyberá možnosti alebo vykonáva akciu vo formulári.

## Kedy nepoužiť

Nepoužívajte ho len ako vizuálny dekoratívny prvok bez interakcie. V takom prípade uprednostnite prezentačné komponenty.

## Prístupnosť

Vždy prepojte komponent s popisom (`label`/`aria-label`), zachovajte ovládanie klávesnicou a pri validačných chybách zobrazte zrozumiteľnú správu.

## Odporúčané postupy

- Majte jednotné validačné pravidlá a error stavy naprieč celým formulárom.
- Pri asynchrónnych operáciách zobrazte stav načítania alebo disabled stav.
- Pri zložitých formulároch preferujte menšie sekcie a okamžitú spätnú väzbu.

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
