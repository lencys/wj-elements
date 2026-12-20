---
title: 'Dropdown'
---

import Props from '@ionic-internal/component-api/v1-sk/dropdown/props.md';
import Events from '@ionic-internal/component-api/v1-sk/dropdown/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/dropdown/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/dropdown/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/dropdown/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/dropdown/slots.md';

<head>
  <title>Dropdown | WebJET Element pre zobrazenie kontextového menu</title>
  <meta
    name="description"
    content="Dropdown element slúži na zobrazenie kontextového menu po kliknutí na tlačidlo. Umožňuje používateľovi zvoliť jednu z preddefinovaných možností."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Dropdown element slúži na zobrazenie kontextového menu po kliknutí na tlačidlo. Umožňuje používateľovi zvoliť jednu z preddefinovaných možností. Obsahuje element [Button](./button.md), ktorý funguje ako aktivátor a element [Menu](./menu.md) s obsahom v podobe jednotlivých položiek [MenuItem.](./menu-item.md).

## Základné použitie

Ukážka zobrazuje základný dropdown so spúšťačom a obsahom menu. Je to dobrý východiskový bod pre bežné akčné alebo navigačné menu.

import Basic from '@site/static/usage/v1/dropdown/basic/index.md';

<Basic />

## Ponechanie otvoreného panelu

Boolean atribút `stay-open` zabráni zatvoreniu pri kliknutí mimo dropdownu aj na pozadie mobilného bottom sheetu.
Platí aj pri použití `portaled`. Predvolene atribút nie je zapnutý, takže existujúce dropdowny sa naďalej zatvárajú kliknutím mimo.
JavaScript property `stayOpen` umožňuje nastavenie meniť aj počas otvorenia bez prekreslenia obsahu; hodnotou `false` atribút odstránite.

Tlačidlo X dodáva aplikácia a jeho obsluha volá `onClose()`, ako v ukážke. Zatvorenie cez spúšťač, výber položky menu a `onClose()` zostáva funkčné.
Pri `trigger="hover"` sa panel naďalej zatvára po odchode kurzora. Atribút sám nepridáva obsluhu klávesu Escape.

```html
<wje-dropdown id="help-dropdown" stay-open portaled>
  <wje-button slot="trigger">Pomoc</wje-button>
  <div>
    <wje-button id="close-help" label="Zavrieť">×</wje-button>
    <p>Pomocný panel zostane otvorený pri práci na stránke.</p>
  </div>
</wje-dropdown>
```

```js
const dropdown = document.querySelector('#help-dropdown');
const close = dropdown.querySelector('#close-help');
close.addEventListener('wje-button:click', () => dropdown.onClose());
```

## Mobilný bottom sheet

Ukážka prepína dropdown do mobilnej prezentácie cez atribúty `mobile-presentation="bottom-sheet"` a `mobile-break-point`.
Backdrop aj samotný sheet sú štýlované cez CSS vlastné premenné na úrovni použitia komponentu.
Na mobile sa obsah portáluje mimo pôvodného layoutu, takže sa neoreže v kontajneroch s `overflow: hidden`.
Backdrop je dostupný cez exportovaný part `backdrop` a panel cez `popup-native`.

import MobileSheet from '@site/static/usage/v1/dropdown/mobile-sheet/index.md';

<MobileSheet />

## Vnorený dropdown v dialógu

Ukážka používa dropdown ako miesto, odkiaľ používateľ otvorí dialóg s ďalším dropdownom.
Kliknutie na položku vo vnorenom dropdowne zatvorí iba vnútorný dropdown a ponechá nadradený dropdown otvorený.

import OpenDialog from '@site/static/usage/v1/dropdown/open-dialog/index.md';

<OpenDialog />

## Zobrazenie na hover

Ukážka prepína dropdown z kliknutia na hover, aby bolo vidieť rozdiel v správaní aj vhodnosť tohto vzoru.

import Hover from '@site/static/usage/v1/dropdown/hover/index.md';

<Hover />

## Dropdown s tooltipom

Táto ukážka ukazuje, ako komponent `wje-dropdown` použiť spolu s tooltipom na doplnenie krátkeho kontextu.

import Tooltip from '@site/static/usage/v1/dropdown/tooltip/index.md';

<Tooltip />

## Dropdown s avatarom

Ukážka používa avatar ako trigger dropdownu, čo je typický vzor pre profilové menu a používateľské akcie.

import Avatar from '@site/static/usage/v1/dropdown/inner-avatar/index.md';

<Avatar />


## Kedy použiť

Použite `wje-dropdown`, keď potrebujete používateľovi okamžite komunikovať stav, výsledok akcie alebo ďalší krok.

## Kedy nepoužiť

Nepoužívajte viacero konkurenčných feedback kanálov naraz pre jednu udalosť.

## Prístupnosť

Status správy oznamujte cez vhodné ARIA live regióny a pri modálnych prvkoch spravujte fokus (open/close).

## Odporúčané postupy

- Vyberte závažnosť správ (info/success/warning/error) podľa reálneho dopadu na používateľa.
- Pri blokujúcich akciách preferujte potvrdenie iba tam, kde hrozí nevratná zmena.
- Nastavte konzistentné timeouty, aby používateľ stihol správu prečítať.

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
