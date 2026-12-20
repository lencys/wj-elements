---
title: 'Tree Item'
---

<!-- import Props from '@ionic-internal/component-api/v1-sk/tree-item/props.md';
import Events from '@ionic-internal/component-api/v1-sk/tree-item/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/tree-item/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/tree-item/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/tree-item/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/tree-item/slots.md'; -->

<head>
  <title>Tree Item: Položka stromu</title>
  <meta
    name="description"
    content="Tree Item (wje-tree-item) element predstavuje jednotlivú položku v rámci Tree komponentu. Môže obsahovať text, ikony alebo ďalšie vnorené položky, čím umožňuje vytvárať hierarchické."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Tree Item (wje-tree-item) element predstavuje jednotlivú položku v rámci Tree komponentu. Môže obsahovať text, ikony alebo ďalšie vnorené položky, čím umožňuje vytvárať hierarchické štruktúry.

:::note Poznámka

Pre príklady celého stromu si pozrite dokumentáciu komponentu [Tree](./tree.md).

:::

## Presúvanie a štýlovanie

Ak rodičovský `wje-tree` používa atribút `reorder`, obsah priamo vložený do slotu `start` sa použije ako drag handle.
Samotný `wje-tree-item` potom zobrazuje drop stav cez interné triedy stromu a pseudo-elementy riadku, bez potreby
`data-*` atribútov.

Farby, border a drop indikátory sa nastavujú cez theme tokeny. Default hodnoty sú v `light.css`; `dark.css` mení iba
farebné tokeny. Na lokálne prispôsobenie možno použiť napr. `--wje-tree-item-drop-color`,
`--wje-tree-item-border-radius`, `--wje-tree-item-border-width`, `--wje-tree-item-drop-line-width` alebo
`--wje-tree-item-drop-border-radius`.


## Kedy použiť

Použite `wje-tree-item`, keď používateľ potrebuje orientáciu v aplikácii alebo prechod medzi stavmi/obrazovkami.

## Kedy nepoužiť

Nepoužívajte viac paralelných navigačných vzorov, ktoré si navzájom konkurujú.

## Prístupnosť

Zabezpečte jasné active/selected stavy, predvídateľné poradie tabulátora a pomenovanie ovládacích prvkov.

## Odporúčané postupy

- Držte URL a UI stav v synchronizácii, aby bola navigácia reprodukovateľná.
- Používajte konzistentné názvoslovie položiek naprieč menu, breadcrumbom a tabmi.
- Pri hlbokých štruktúrach pridajte pomocný kontext (breadcrumb, nadpis, ikony).
- Pri 3+ úrovniach vnorenia dolaďte odsadenie cez `--wje-tree-item-indent`, aby boli úrovne vizuálne jednoznačné.

## Atribúty a vlastnosti

<!-- <Props /> -->

## Udalosti

<!-- <Events /> -->

## Metódy

<!-- <Methods /> -->

## CSS tieňové časti

Pravidlo `.tree-toggle-end wje-tree-item::part(toggle) { order: 1; }` presunie ovládač rozbalenia a zbalenia na koniec riadka aj za akcie v slote `end`. Pri položke bez potomkov je tento prvok prázdny. V ukážke kliknite na ovládač vpravo a rozbaľte priečinok.

import TogglePosition from '@site/static/usage/v1/tree/toggle/index.md';

<TogglePosition />

## CSS vlastné premenné

<!-- <CustomProps /> -->

## Sloty

<!-- <Slots /> -->
