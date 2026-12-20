---
title: OrgChart
description: Vytvorte organizačnú štruktúru z HTML alebo dát vo formáte JSON. Zoskupte zamestnancov do tímov a zobrazte oddelenie aj bez vedúceho.
---

import Props from '@ionic-internal/component-api/v1-sk/orgchart/props.md';
import Methods from '@ionic-internal/component-api/v1-sk/orgchart/methods.md';

`wje-orgchart` rozmiestni karty v strome a prepojí ich spojnicami. Kartu človeka alebo oddelenia vytvoríte pomocou [OrgChartItem](./orgchart-item.md). Viacero kariet môžete spojiť do tímu pomocou [OrgChartGroup](./orgchart-group.md).

## Základné použitie

Do položky `wje-orgchart-item` vložte ďalší `wje-orgchart` so `slot="child"`. Jeho položky sa zobrazia pod rodičom. Kliknutím na mínus pod kartou **A** zbalíte vetvu s položkami **A1** a **A2**.

import Basic from '@site/static/usage/v1/orgchart/basic/index.md';

<Basic />

## Organizačná štruktúra z JSON dát {#vytvorenie-org-štruktúry-pomocou-dát-v-json-formáte}

V ukážke vytvára JavaScript pre každú osobu kartu s menom (`name`) a pozíciou (`role`). Z poľa `reports` zostaví vetvu priamych podriadených. Tlačidlami **Design** a **Engineering** vyberiete tím podľa poľa `team`. Možnosť **All teams** zobrazí celý strom.

[Otvoriť ukážku](https://elements.webjet.sk/usage/v1/orgchart/json/demo.html) · [Upraviť súbor team.json v StackBlitzi](https://stackblitz.com/github/lencys/wj-elements/tree/main/examples/orgchart?file=team.json)

import JsonExample from '@site/static/usage/v1/orgchart/json/index.md';

<JsonExample />

## Skupiny

Vložte členov tímu do `wje-orgchart-group`. V ukážke zdieľajú **B1** a **B2** jednu skupinu, kým **B3** má vlastnú vetvu. Atribútom `title` môžete skupine pridať nadpis.

import Group from '@site/static/usage/v1/orgchart/group/index.md';

<Group />

## Virtuálne uzly

Ak oddelenie nemá vedúceho, označte jeho položku atribútom `virtual`. Zachováte vetvu bez prázdnej karty a ovládania na zbalenie. Atribút `flat` na vnorenom strome odstráni hornú spojnicu aj medzeru, ktorú by zaberala.

```html
<wje-orgchart-item virtual>
  <wje-orgchart slot="child" flat>
    <wje-orgchart-group title="Presales">
      <wje-orgchart-item>Oliver Ardo</wje-orgchart-item>
    </wje-orgchart-group>
  </wje-orgchart>
</wje-orgchart-item>
```

## Spojnice {#line}

V ukážke vedie od karty **A** jedna spojnica ku skupine **Team**. Samostatnú vetvu pre každého člena vytvoríte vložením jeho položky priamo do vnoreného stromu.

import Line from '@site/static/usage/v1/orgchart/line/index.md';

<Line />

## Ovládanie stromu {#controls}

Do vyhľadávania zadajte ID `b2` a kliknite na lupu. Skript ukážky nájde a vycentruje príslušnú kartu. Posúvanie, zmenu mierky a vyhľadávanie zabezpečuje JavaScript v ukážke.

import Controls from '@site/static/usage/v1/orgchart/controls/index.md';

<Controls />

## Kedy použiť

Organizačný strom použite, keď chcete ukázať, kto vedie tím a komu sa jednotliví členovia zodpovedajú.

## Kedy nepoužiť

Ak používatelia potrebujú najmä vyhľadať kontakt podľa mena, vhodnejší je adresár s vyhľadávaním.

## Prístupnosť

Pomenujte strom pomocou `aria-label`. Na kartách uveďte meno a pozíciu aj ako text. Ak pridáte filtre, overte, že sa dajú ovládať klávesnicou.

## Odporúčané postupy

Pri veľkom počte tímov umožnite používateľom zobraziť len vybrané oddelenie. Na úzkej obrazovke nechajte priestor na vodorovné posúvanie stromu.

## Atribúty a vlastnosti

<Props />

## Udalosti

Samotný strom nevysiela vlastné udalosti. Kliknutie na kartu spracujte cez `wje-orgchart-item:click` a kliknutie na skupinu cez `wje-orgchart-group:click`.

## Metódy

<Methods />

## CSS tieňové časti

Selektor `wje-orgchart::part(native)` sprístupňuje vnútorný kontajner, ktorý rozmiestňuje položky v riadku.

## CSS vlastné premenné

Premenná `--wje-orgchart-height-line` určuje výšku hornej spojnice. Šírku kariet nastavíte pomocou `--wje-orgchart-item-width`.

## Sloty

Do predvoleného slotu stromu vložte položky alebo skupiny. Pomenovaný slot `child` patrí položke `wje-orgchart-item` a slúži na vnorenie ďalšej úrovne.
