---
title: 'Toolbar Action'
---

import Props from '@ionic-internal/component-api/v1-sk/toolbar-action/props.md';
import Events from '@ionic-internal/component-api/v1-sk/toolbar-action/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/toolbar-action/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/toolbar-action/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/toolbar-action/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/toolbar-action/slots.md';

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Stránka pre `wje-toolbar-action` bola automaticky doplnená, aby dokumentácia pokrývala aktuálnu verziu komponentov.
Detailné návody na použitie a odporúčania doplníme v ďalšej obsahovej fáze.

`wje-toolbar-action` zoskupuje akčné tlačidlá v toolbare a podporuje responzívne zbaľovanie cez atribút `breakpoint`. Po jeho prekročení sa akcie presunú do overflow menu s tromi bodkami. Ak už komponent obsahuje vlastný `wje-dropdown`, overflow položky sa doplnia priamo do jeho menu a oddelia sa cez `wje-divider`. Napojenie na existujúci dropdown prebehne spoľahlivo už po načítaní stránky, bez potreby otvoriť menu alebo meniť šírku okna.

Štandardne sa do overflow správajú všetky priame `wje-button` prvky. Ak potrebujete pridať aj iný typ akcie, označte ho atribútom `data-toolbar-action` a komponent ho zahrnie do rovnakého mechanizmu zbalenia aj presunu do menu.
Pri ikonkových tlačidlách sa text overflow položky odvodzuje z `aria-label`, `title`, `label`, `data-label` alebo `tooltip`.
Ikona z `slot="icon-only"` alebo bez slotu sa pri presune do menu automaticky nastaví do `slot="start"`, aby menu ostalo vizuálne zarovnané.

```html
<wje-toolbar-action breakpoint="md" visible-items="1">
  <wje-button tooltip="Tiles">
    <wje-icon name="grid-dots"></wje-icon>
  </wje-button>
  <wje-button tooltip="Delete">
    <wje-icon slot="icon-only" name="trash"></wje-icon>
  </wje-button>
</wje-toolbar-action>
```

## Kedy použiť

Použite `wje-toolbar-action` na skladanie stabilného rozloženia stránky s jasnou hierarchiou obsahu.

## Kedy nepoužiť

Nepoužívajte ho na riešenie biznis logiky ani na stavovú orchestráciu komponentov.

## Prístupnosť

Zachovajte semantiku dokumentu (`header`, `main`, `aside`, `footer`) a logické poradie fokusovateľných prvkov.

## Odporúčané postupy

- Najprv definujte desktop/mobile breakpoints a až potom dolaďujte detaily.
- Preferujte konzistentné spacing tokeny pred ad-hoc margin/padding hodnotami.
- Pri layoutoch s overflow vždy otestujte klávesnicovú navigáciu a čítačky.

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
