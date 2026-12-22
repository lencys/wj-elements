---
title: 'TabGroup'
---

import Props from '@ionic-internal/component-api/v1-sk/tab-group/props.md';
import Events from '@ionic-internal/component-api/v1-sk/tab-group/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/tab-group/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/tab-group/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/tab-group/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/tab-group/slots.md';

<head>
  <title>TabGroup | Navigácia založená na záložkách</title>
  <meta
    name="description"
    content="TabGroup zobrazuje navigáciu založenú na záložkách, ktorá umožňuje používateľom prepínať sa a zobrazovať rôzne časti obsahu aplikácie bez potreby prechádzať na inú stránku."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

`wje-tab-group` zobrazuje obsah jednej záložky naraz. Každú [záložku](tab.md) vložte do `slot="nav"`. Jej atribút `panel` musí zodpovedať atribútu `name` príslušného [panela](tab-panel.md).

## Základné použitie

Záložka s atribútom `active` sa zobrazí ako prvá. V ukážke je to **Custom**. Záložku **Disabled** s atribútom `disabled` nemožno vybrať.

import Basic from '@site/static/usage/v1/tab-group/basic/index.md';

<Basic />

## Tlačidlo pre ďalšie záložky

Pri umiestnení `top` alebo `bottom` sa záložky, ktoré sa nezmestia do riadka, presunú do ponuky. Tlačidlo ponuky má predvolene ikonu troch bodiek. Do `slot="more-trigger"` môžete vložiť text a voliteľnú ikonu. Tlačidlo už vytvára komponent, preto do slotu nevkladajte ďalšie tlačidlo ani odkaz.

Otvorte **More** a vyberte **Team members**. Pri zmene šírky navigácie alebo názvu tlačidla komponent prepočíta počet viditeľných záložiek a zachová vybraný panel.

import MoreTrigger from '@site/static/usage/v1/tab-group/more-trigger/index.md';

<MoreTrigger />

## Umiestnenie záložiek

Atribút `variant` určuje polohu záložiek vzhľadom na panel. Predvolene sú nad panelom (`top`).

### Start

Pri `variant="start"` sú záložky v stĺpci vľavo od panela.

import Start from '@site/static/usage/v1/tab-group/start/index.md';

<Start />

### End

Pri `variant="end"` sú záložky v stĺpci vpravo od panela.

import End from '@site/static/usage/v1/tab-group/end/index.md';

<End />

### Bottom

Pri `variant="bottom"` je riadok záložiek pod panelom.

import Bottom from '@site/static/usage/v1/tab-group/bottom/index.md';

<Bottom />

## Prístupnosť

Skupine dajte výstižný názov cez `aria-label`. Ak ikona iba dopĺňa text tlačidla, pridajte jej `aria-hidden="true"`.

## Atribúty a vlastnosti

<Props />

## Udalosti

Udalosť `wje-tab:change` pri kliknutí vysiela [záložka](tab.md).

<Events />

## Metódy

<Methods />

## CSS tieňové časti

<Parts />

## CSS vlastné premenné

<CustomProps />

## Sloty

<Slots />
