---
title: 'Breadcrumbs'
---

import Props from '@ionic-internal/component-api/v1-sk/breadcrumbs/props.md';
import Events from '@ionic-internal/component-api/v1-sk/breadcrumbs/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/breadcrumbs/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/breadcrumbs/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/breadcrumbs/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/breadcrumbs/slots.md';

<head>
  <title>Breadcrumbs | Navigačná cesta</title>
  <meta
    name="description"
    content="Breadcrumbs je komponent, ktorý zobrazuje cestu, po ktorej používateľ prešiel v rámci aplikácie alebo webu. Tento element zobrazuje hierarchické usporiadanie stránok, v ktorom každý segment."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Breadcrumbs je komponent, ktorý zobrazuje cestu, po ktorej používateľ prešiel v rámci aplikácie alebo webu. Tento element zobrazuje hierarchické usporiadanie stránok, v ktorom každý segment cesty [**Breadcrumb**](../breadcrumb) je hyperlink, umožňujúci rýchly návrat na predchádzajúce úrovne. Breadcrumbs môže obsahovať ikonu.

## Základné použitie

Ukážka zobrazuje základný breadcrumb trail s niekoľkými úrovňami, aby bolo jasné, ako sa skladá navigačná cesta a kde je aktívna položka.

import Basic from '@site/static/usage/v1/breadcrumbs/basic/index.md';

<Basic />

## Dátové položky

Okrem ručne vložených `wje-breadcrumb` elementov môžete breadcrumb trail riadiť aj cez property `items`. Komponent z poľa vytvorí položky a pri ďalšom nastavení porovná nové dáta s existujúcim DOM podľa `id`, takže upraví iba zmenené položky. Rovnaké dáta môžete odovzdať aj ako JSON string cez atribút `items`, ak komponent konfigurujete priamo v HTML.

```js
const breadcrumbs = document.querySelector('wje-breadcrumbs');

breadcrumbs.items = [
  { id: 'home', label: '', title: 'Home', href: '/', icon: 'home' },
  { id: 'documents', label: 'Documents', href: '/documents' },
  { id: 'invoice', label: 'Invoice', disabled: true, data: { folderId: 10 } },
];

breadcrumbs.addEventListener('wje-breadcrumbs:item-click', (event) => {
  const { item, index, originalEvent } = event.detail;

  if (item.disabled) {
    event.preventDefault();
  }
});
```

Položka podporuje polia `id`, `label`, `title`, `href`, `icon`, `disabled` a vlastné `data`.
Pri ikonkových položkách bez viditeľného `label` použite `title`, aby collapsed dropdown vedel zobraziť čitateľný text.
Klik na dátovo riadenú položku dispatchuje `wje-breadcrumbs:item-click`; ak listener zavolá `event.preventDefault()`, pôvodná navigácia sa zastaví.

## Použitie s ikonami

Ukážka pridáva ikony priamo k breadcrumb položkám. Hodí sa v prípadoch, keď potrebujete rýchlejšie rozlíšiť sekcie aj vizuálne, nielen textom.

import IconsOnItems from '@site/static/usage/v1/breadcrumbs/icons/icons-on-items/index.md';

<IconsOnItems />

## Vlastná ikona oddeľovača

Ukážka mení predvolený oddeľovač breadcrumbov za vlastnú ikonu. Je to vhodné vtedy, keď chcete trail priblížiť vizuálnemu štýlu zvyšku aplikácie.

import CustomSeparators from '@site/static/usage/v1/breadcrumbs/icons/custom-separators/index.md';

<CustomSeparators />

## Zbaľovací breadcrumb

### Maximálny počet položiek

Ak je v zozname viac položiek ako hodnota `maxItems`, zoznam sa zbalí. Hodnota `max-items` určuje celkový počet viditeľných breadcrumb prvkov vrátane indikátora `...`.

Ak chcete zbaľovať iba pod konkrétnou šírkou obrazovky, pridajte atribút `breakpoint`. Podporuje tokeny `sm`, `md`, `lg`, `xl`, `2xl`/`xxl` aj priamu číselnú hodnotu v pixeloch. Nad breakpointom ostane trail rozbalený aj vtedy, keď má viac položiek ako `max-items`.

Pre toolbar alebo úzke hlavičky môžete pod breakpointom schovať celý trail do jedného menu pomocou `breakpoint-collapse="menu"`. Nad breakpointom ostáva bežné skrátenie podľa `max-items`, pod breakpointom ostane v toolbare iba kompaktný indikátor a všetky breadcrumb položky sa presunú do jeho mobilného zobrazenia alebo dropdownu.

Mobilné zobrazenie riadi `collapsed-variant`. Pôvodná hodnota `dropdown` ostáva podporovaná. Pre kompaktné hlavičky sú dostupné aj hodnoty `text`, `back`, `parent-title`, `menu-title` a `sheet`. Pre disk alebo file manager je odporúčané `collapsed-variant="back"`, ktoré zobrazí parent akciu a aktuálny názov:

```html
<wje-breadcrumbs breakpoint="lg" breakpoint-collapse="menu" collapsed-variant="back">
  <wje-breadcrumb href="/disk">Disk</wje-breadcrumb>
  <wje-breadcrumb href="/disk/personal">Personal</wje-breadcrumb>
  <wje-breadcrumb>TESTS</wje-breadcrumb>
</wje-breadcrumbs>
```

Predvolený hamburger v tomto režime môžete zmeniť cez `breakpoint-collapse-icon`, alebo nahradiť celé tlačidlo slotom `breakpoint-collapse-trigger`. Ak slot nepoužijete, zobrazí sa predvolený `wje-button`.

```html
<wje-breadcrumbs breakpoint="lg" breakpoint-collapse="menu" breakpoint-collapse-icon="menu-2">
  <wje-breadcrumb href="/home" title="Home" aria-label="Home"><wje-icon slot="start" name="home"></wje-icon></wje-breadcrumb>
  <wje-breadcrumb href="/photography">Photography</wje-breadcrumb>
</wje-breadcrumbs>

<wje-breadcrumbs breakpoint="lg" breakpoint-collapse="menu">
  <wje-button slot="breakpoint-collapse-trigger" fill="outline" label="Breadcrumb menu">
    <wje-icon name="menu-2"></wje-icon>
  </wje-button>

  <wje-breadcrumb href="/home" title="Home" aria-label="Home"><wje-icon slot="start" name="home"></wje-icon></wje-breadcrumb>
  <wje-breadcrumb href="/photography">Photography</wje-breadcrumb>
</wje-breadcrumbs>
```

import MaxItems from '@site/static/usage/v1/breadcrumbs/collapsing-items/max-items/index.md';

<MaxItems />

### Počet položiek pred alebo po zbalení

Keď sú položky zbalené, počet položiek pred a za indikátorom možno riadiť vlastnosťami `itemsBeforeCollapse` a `itemsAfterCollapse`. Ak `itemsAfterCollapse` nenastavíte, dopočíta sa automaticky z `max-items`.

import ItemsBeforeAfter from '@site/static/usage/v1/breadcrumbs/collapsing-items/items-before-after/index.md';

<ItemsBeforeAfter />

### Rozbaľovacie okno

Zbalené položky je možné zobraziť aj v podobe rozbaľovacieho okna použitím vlastnosti `collapsed-variant` s hodnotou `dropdown`.

import PopoverOnClick from '@site/static/usage/v1/breadcrumbs/collapsing-items/popover-on-click/index.md';

<PopoverOnClick />

### Rozbalenie po kliknutí

Ak nechcete rozbaľovacie menu, predvolený button variant zobrazí skryté položky priamo v traili po kliknutí na indikátor zbalenia.

import ExpandOnClick from '@site/static/usage/v1/breadcrumbs/collapsing-items/expand-on-click/index.md';

<ExpandOnClick />

## Úprava štýlov

### Farebné varianty

Farby breadcrumbov sa upravujú cez CSS premenné na `wje-breadcrumb`, takže si môžete pripraviť aj vlastné významové varianty pre konkrétne trail-y.

import Colors from '@site/static/usage/v1/breadcrumbs/theming/colors/index.md';

<Colors />

### CSS vlastné premenné

Ak potrebujete jemnejšie doladiť predvolený vzhľad, upravte CSS premenné pre text a hover stav jednotlivých breadcrumb položiek.

import CssProperties from '@site/static/usage/v1/breadcrumbs/theming/css-properties/index.md';

<CssProperties />


## Kedy použiť

Použite `wje-breadcrumbs`, keď používateľ potrebuje orientáciu v aplikácii alebo prechod medzi stavmi/obrazovkami.

## Kedy nepoužiť

Nepoužívajte viac paralelných navigačných vzorov, ktoré si navzájom konkurujú.

## Prístupnosť

Zabezpečte jasné active/selected stavy, predvídateľné poradie tabulátora a pomenovanie ovládacích prvkov.

## Odporúčané postupy

- Držte URL a UI stav v synchronizácii, aby bola navigácia reprodukovateľná.
- Používajte konzistentné názvoslovie položiek naprieč menu, breadcrumbom a tabmi.
- Pri hlbokých štruktúrach pridajte pomocný kontext (breadcrumb, nadpis, ikony).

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
