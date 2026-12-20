---
title: 'Toast'
---

import Props from '@ionic-internal/component-api/v1-sk/toast/props.md';
import Events from '@ionic-internal/component-api/v1-sk/toast/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/toast/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/toast/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/toast/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/toast/slots.md';
import Stacked from '@site/static/usage/v1/toast/stacked/index.md';

<head>
  <title>Toast | Nenápadný spôsob zobrazovania krátkych oznámení</title>
  <meta
    name="description"
    content="Komponent Toast poskytuje nenápadný spôsob zobrazovania krátkych oznámení používateľovi. Sú navrhnuté tak, aby sa objavovali a mizli plynulo, čím sa zabezpečí, že sa dôležité informácie."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Komponent Toast poskytuje nenápadný spôsob zobrazovania krátkych oznámení používateľovi. Sú navrhnuté tak, aby sa objavovali a mizli plynulo, čím sa zabezpečí, že sa dôležité informácie dostanú k používateľom bez toho, aby boli rušivé.

## Stacked toasty a pozície

Toast podporuje aj vrstvený stack cez atribút `stacked`. V kombinácii s `stack-position="top-center"` alebo
`stack-position="bottom-center"` sa notifikácie ukladajú do stredu obrazovky, najnovšia ostáva navrchu a staršie
toast-y sa v collapsed stave zmenšujú. Pri hover sa stack rozbalí do plnej veľkosti v poradí, v akom boli vytvorené.
Rovnaký stack režim vieš použiť aj v rohoch cez `top-start`, `top-end`, `bottom-start` a `bottom-end`. V ukážke nižšie
si vieš cez selecty meniť režim, pozíciu aj farebný variant toastu.

<Stacked />

## Konfigurácia stacku

- `stacked` zapne nový vrstvený režim bez zmeny defaultného správania bežných toastov.
- `stack-position` určuje umiestnenie stacku. Pre centered režim použite `top-center` alebo `bottom-center`.
- `stack-depth` určuje počet vizuálnych úrovní v collapsed stave. Predvolená hodnota je `3`.

## Toast nad modálnym dialógom

Toasty spustené cez `start()` sa zobrazujú nad natívnym dialógom otvoreným cez `showModal()`, aj nad
`wje-dialog`. Krížik toastu s atribútom `closable` zostáva dostupný, takže používateľ môže zavrieť
hlásenie a pokračovať v otvorenom dialógu. Stack používa Popover API a prispôsobí sa otvoreniu aj
zatvoreniu dialógu; existujúce toasty pritom pokračujú v odpočítavaní svojho času.

Volania `window.notify(...)` v aplikáciách, ktoré vytvárajú toast cez `start()`, sa nemenia. Vložené
toasty zobrazené iba atribútom `open` zostávajú na svojom mieste v obsahu.

## Kedy použiť

Použite `wje-toast`, keď potrebujete používateľovi okamžite komunikovať stav, výsledok akcie alebo ďalší krok.

## Kedy nepoužiť

Nepoužívajte viacero konkurenčných feedback kanálov naraz pre jednu udalosť.

## Prístupnosť

Status správy oznamujte cez vhodné ARIA live regióny a pri modálnych prvkoch spravujte fokus (open/close).

## Odporúčané postupy

- Vyberte závažnosť správ (info/success/warning/error) podľa reálneho dopadu na používateľa.
- Pri blokujúcich akciách preferujte potvrdenie iba tam, kde hrozí nevratná zmena.
- Nastavte konzistentné timeouty, aby používateľ stihol správu prečítať.
- Pri väčšom počte toastov použite `stacked` a primeraný `stack-depth`, aby stack zostal čitateľný.
- Pre centered stack odporúčame nastaviť jednotnú šírku cez `--wje-toast-stack-width`.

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
