---
title: 'Popup'
---

import Props from '@ionic-internal/component-api/v1-sk/popup/props.md';
import Events from '@ionic-internal/component-api/v1-sk/popup/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/popup/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/popup/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/popup/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/popup/slots.md';

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

`wje-popup` je nízkoúrovňový overlay, ktorý používa napríklad `wje-dropdown` a `wje-select`.
Okrem klasického plávajúceho panelu pri anchor elemente podporuje aj responzívnu mobilnú prezentáciu ako bottom sheet.

## Zatváranie kliknutím mimo

Boolean atribút `stay-open` alebo property `stayOpen = true` ponechá popup otvorený pri kliknutí mimo aj na mobilné pozadie, vrátane portálovaného obsahu.
Predvolene je vypnutý. Property možno meniť počas otvorenia; `false` odstráni atribút a obnoví zatváranie kliknutím mimo.
Metóda `hide()` zostáva funkčná, takže aplikácia môže pripojiť vlastné tlačidlo X. `wje-dropdown` prenáša rovnaké nastavenie do svojho popupu automaticky.

## Mobilný bottom sheet

Nastavte `mobile-presentation="bottom-sheet"` a `mobile-break-point`, ak sa má popup pod zadanou šírkou zobraziť ako sheet zospodu.
V tomto režime popup presunie obsah do portálu, zobrazí backdrop a vypne Floating UI pozicionovanie, aby panel držal spodnú hranu viewportu.

```html
<wje-popup mobile-presentation="bottom-sheet" mobile-break-point="768">
  <wje-button slot="anchor">Open</wje-button>
  <wje-menu variant="context">
    <wje-menu-item>Confirm</wje-menu-item>
    <wje-menu-item>Cancel</wje-menu-item>
  </wje-menu>
</wje-popup>
```

Backdrop je dostupný cez `::part(backdrop)` a panel cez `::part(native)`.
Pre mobile sheet sú dostupné CSS premenné `--wje-popup-backdrop-background`, `--wje-popup-backdrop-opacity`,
`--wje-popup-mobile-background`, `--wje-popup-mobile-border-radius`, `--wje-popup-mobile-box-shadow`,
`--wje-popup-mobile-max-height`, `--wje-popup-mobile-transition-duration` a `--wje-popup-mobile-transition-easing`.

Ak je popup označený `size`, predvolene sa drží šírky anchor elementu.
Komponenty, ktoré potrebujú širší obsah počas načítavania, môžu interne zapnúť `contentAwareSize`, aby popup rástol podľa obsahu.

## Kedy použiť

Použite `wje-popup`, keď staviate vlastný overlay naviazaný na trigger alebo potrebujete zdieľaný základ pre menu, select či kontextový panel.

## Kedy nepoužiť

Nepoužívajte viacero konkurenčných feedback kanálov naraz pre jednu udalosť.

## Prístupnosť

Trigger musí mať zrozumiteľný názov a pri menu obsahu nastavte vhodné roly na vnorených položkách.
Pri mobile sheet režime overte, že backdrop dismiss nie je jediný spôsob zatvorenia.

## Odporúčané postupy

- Pri bežných dropdown scenároch používajte vyššie komponenty ako `wje-dropdown` alebo `wje-select`.
- Pri `portal` režime overte, že udalosti a router linky ostávajú naviazané aj po presune obsahu.
- Pri mobile sheet režime dolaďte backdrop a max-height cez CSS premenné podľa konkrétneho layoutu.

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
