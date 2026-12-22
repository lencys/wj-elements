---
title: 'Pagination'
---

import Props from '@ionic-internal/component-api/v1-sk/pagination/props.md';
import Events from '@ionic-internal/component-api/v1-sk/pagination/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/pagination/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/pagination/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/pagination/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/pagination/slots.md';

<head>
  <title>Pagination | Komponent stránkovania v aplikáciách</title>
  <meta
    name="description"
    content="API dokumentácia pre wje-pagination vrátane odporúčaného použitia, atribútov, udalostí, metód, možností štýlovania a slotov."
  />
</head>

Komponent `Pagination` slúži na zobrazenie stránkovania v aplikáciách. Umožňuje používateľom navigovať medzi rôznymi stránkami obsahu a zlepšuje tak používateľskú skúsenosť pri prehliadaní veľkého množstva údajov.

## Základné použitie

Ukážka predstavuje najjednoduchšiu pagináciu s predvolenými ovládacími prvkami a zobrazením stránok.

import Basic from '@site/static/usage/v1/pagination/basic/index.md';

<Basic />

## Max pages

Ukážka obmedzuje počet naraz zobrazených stránok, takže je dobre vidieť skracovanie dlhšej paginácie.

import MaxPages from '@site/static/usage/v1/pagination/max-pages/index.md';

<MaxPages />

## Počet strán okolo aktuálnej stránky

`sibling-count` určuje, koľko čísel sa zobrazí pred aktuálnou stránkou a za ňou.
Prvá a posledná stránka zostávajú dostupné. Na začiatku a na konci sa rad čísel posunie.
Hodnota `0` skryje susedné čísla v strede radu. Nastavením `siblingCount` na `null`
obnovíte správanie podľa `max-pages`.

Ukážka začína na šiestej stránke (`page="5"`). Pri zúžení okna zníži počet čísel
na každej strane z dvoch na jedno. Sloty `previous-icon` a `next-icon` menia
ikony tlačidiel a zachovávajú ich prístupné názvy.

import SiblingCount from '@site/static/usage/v1/pagination/sibling-count/index.md';

<SiblingCount />

## Round

Ukážka mení tvar prvkov paginácie na okrúhly variant, čo ovplyvní celkový vizuálny charakter navigácie.

import Round from '@site/static/usage/v1/pagination/round/index.md';

<Round />

## First, Last Buttons

Ukážka sa sústreďuje na tlačidlovú podobu paginácie, kde dominujú akcie predchádzajúcej a ďalšej stránky.

import Buttons from '@site/static/usage/v1/pagination/buttons/index.md';

<Buttons />

## Show info

Ukážka dopĺňa k paginácii textové informácie o stave, napríklad aktuálnu stranu alebo rozsah výsledkov.

import Info from '@site/static/usage/v1/pagination/info/index.md';

<Info />

## Responzívne rozloženie

Ak má komponent menej ako 768 px (`md`), automaticky rozdelí výber počtu záznamov
a informáciu o rozsahu do súhrnného riadka a navigáciu zobrazí pod nimi. Používa
CSS container query, takže reaguje na vlastnú dostupnú šírku a nepotrebuje
responzívny atribút ani JavaScript.

Rozostupy a veľkosti je možné meniť cez CSS custom properties. Jednotlivé časti
sa dajú cielene štylovať cez `::part()`, napríklad
`wje-pagination::part(page-size-label)` alebo
`wje-pagination::part(page-button)`.

import Responsive from '@site/static/usage/v1/pagination/responsive/index.md';

<Responsive />

## Kedy použiť

Použite `wje-pagination` pri zoznamoch a tabuľkách, ktorých výsledky sú rozdelené
na viac stránok. Komponent zobrazuje navigáciu, voliteľný rozsah výsledkov
a voliteľný výber počtu záznamov na stránke; načítanie dát zostáva zodpovednosťou
nadradenej aplikácie.

## Kedy nepoužiť

Nepoužívajte ho len ako vizuálny dekoratívny prvok bez interakcie. V takom prípade uprednostnite prezentačné komponenty.

## Prístupnosť

Komponent používa navigačnú rolu, pomenované predchádzajúce a nasledujúce akcie
a `aria-current="page"` pre aktuálnu stránku. Ak je na jednej obrazovke viac
paginácií, nastavte každej zrozumiteľný `aria-label`.

## Odporúčané postupy

- Pri veľkom počte stránok obmedzte počet viditeľných tlačidiel cez `max-pages`.
- Pri načítavaní ďalšej stránky zabráňte opakovaným požiadavkám v nadradenej aplikácii.
- Pri úpravách vzhľadu preferujte CSS custom properties a shadow parts.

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
