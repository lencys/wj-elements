---
title: 'Select'
---

import Props from '@ionic-internal/component-api/v1-sk/select/props.md';
import Events from '@ionic-internal/component-api/v1-sk/select/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/select/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/select/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/select/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/select/slots.md';
import { Icon } from '@iconify/react';

<head>
  <title>Select | Element rozširuje možnosti štandardného HTML select elementu.</title>
  <meta
    name="description"
    content="**Select** element rozširuje možnosti štandardného HTML select elementu poskytujúc vylepšenú používateľskú skúsenosť."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

**Select** element rozširuje možnosti štandardného HTML select elementu poskytujúc vylepšenú používateľskú skúsenosť. 
Podporuje jednoduchý aj viacnásobný výber možností pomocou atribútu multiple. 
Ponúka rozšírené funkcie ako vymazateľný obsah pomocou atribútu `clearable`, vyhľadávanie v možnostiach pomocou `find` a lenivé načítavanie pre optimalizáciu výkonu s atribútom `lazy`. 
Pri viacnásobnom výbere možností sa vybrané položky zobrazujú ako chipy s konfigurovateľným maximálnym počtom zobrazených položiek. 
Komponent tiež podporuje dynamické načítanie možností z externých zdrojov prostredníctvom elementu [**Options**](../select-options).
Vo `wje-dialog` môžete zoznam možností posúvať kolieskom myši aj bez atribútu `portaled`, a to aj vtedy, keď zoznam presahuje okraj dialógu. Ak rodičovský prvok zoznam orezáva, použite v dialógu `portaled="dialog"` a mimo dialógu `portaled`.

## Základné použitie

V predvolenom nastavení výber umožňuje používateľovi vybrať len jednu možnosť. Zahrnutím elementu `Icon` sa pri možnosti zobrazí aj zvolená ikona.

import SingleSelectionExample from '@site/static/usage/v1/select/basic/single-selection/index.md';

<SingleSelectionExample />

## Výber viacerých položiek

Pridaním atribútu `multiple` umožníte používateľovi vybrať viacero možností.

import MultipleSelectionExample from '@site/static/usage/v1/select/basic/multiple-selection/index.md';

<MultipleSelectionExample />

## Clearable

Pridaním atribútu `clearable` umožníte používateľovi odstrániť všetky zvolené možnosti kliknutím na ikonu <Icon icon="radix-icons:cross-2" height="14" />.

import Clearable from '@site/static/usage/v1/select/clearable/index.md';

<Clearable />

## Ikona a veľkosť písma poľa

Vložte `wje-icon` do slotu `status-icon` priamo vo `wje-select`. Vyberte deň a potom výber vymažte cez `clearable`. Kalendár zostane pred šípkou. Ak má ikona patriť iba ku konkrétnej možnosti, použite slot `end` vo `wje-option`.

Premenná `--wje-select-font-size` nastavuje veľkosť vybranej hodnoty aj zástupného textu. Ukážka zvyšuje predvolených 14 px na 19 px.

import StatusIcon from '@site/static/usage/v1/select/status-icon/index.md';

<StatusIcon />

## Disabled

Pridaním atribútu `disabled` zabránite používateľovi interagovať so Selectom.

import Disabled from '@site/static/usage/v1/select/disabled/index.md';

<Disabled />

## Dynamický zoznam možností

Použitím komponentu Options je podporovaný aj dynamicky generovaný zoznam možností, ktorý sa asynchrónne načíta zo zadanej URL adresy.
Ak sa nevrátia žiadne možnosti, alebo vyhľadávanie nevráti zhodu, dropdown zobrazí prázdny stav s hláškou `Žiadne dáta`.
Text tejto hlášky sa berie z lokalizačného kľúča `wj.select.empty`. Ak ho chcete zmeniť v knižnici, upravte príslušný jazykový súbor v `packages/translations`, napríklad `packages/translations/sk-sk.js` alebo `packages/translations/en-gb.js`. Použitý preklad sa vyberá podľa hodnoty `lang` na komponente alebo nadradenom elemente.
Počas vzdialeného načítavania ostáva prázdny stav skrytý a používateľ vidí loader v popupe.
Keď `wje-options` odošle `wje-options:load`, loader sa odstráni; prázdny stav sa zobrazí iba vtedy, keď sa nenačítala žiadna možnosť.
Popup sa pri async obsahu vie prispôsobiť šírke obsahu, napríklad širšiemu vyhľadávaciemu poľu, namiesto toho, aby zostal striktne na šírke úzkeho select triggera.

```js
export const skSk = {
    // ...
    'wj.select.empty': 'Žiadne dáta',
};
```

import Options from '@site/static/usage/v1/select/options/index.md';

<Options />

## Portaled

Pridaním atribútu `portaled` sa dropdown so zoznamom možností presunie do portálu podobne ako pri `wje-dropdown`.
Tým sa vyhnete orezaniu zoznamu v rodičoch s `overflow: hidden` alebo v zložitejších overlay scenároch. Select pritom stále pracuje s pôvodnými `wje-option` prvkami a podporuje aj dynamické možnosti z `wje-options`.

Vo `wje-dialog` použite `portaled="dialog"`, aby sa zoznam otvoril priamo v dialógu. Pre postupné načítavanie pridajte `lazy` na `wje-select` aj `wje-options`. Výšku zoznamu môžete obmedziť pomocou `max-height` na `wje-select`.

Keď sa pri posúvaní priblížite ku koncu zoznamu, ďalšia stránka sa pridá bez zmeny pozície v zozname. Ak cez `find` zmeníte alebo vymažete filter, nové výsledky nahradia predchádzajúce a zoznam sa vráti na začiatok.

Obsah slotu `footer` sa zobrazí pod možnosťami aj v portáli. V prvej ukážke tlačidlo v pätičke zruší výber. Ak pätičku štýlujete, použite selektor na jej prvku. Pri otvorení sa prvok presunie mimo `wje-select`.

Kliknite na **Choose template** a otvorte zoznam šablón životopisu. Posuňte sa na ďalšiu stránku, vyhľadajte `sk`, zmeňte filter na `en` a potom ho vymažte. V zozname majú zostať iba aktuálne výsledky bez duplicít.

Ukážka používa lokálne dáta. V ukážkach kódu nahraďte `/api/templates` vlastnou adresou. Vďaka `search-to-query-params` dostane API filter v parametri `search` spolu s `page` a `size`. Odpoveď obsahuje číslo stránky `number` od nuly, počet stránok `totalPages` a pole `data` s položkami `value` a `text`.

import Portaled from '@site/static/usage/v1/select/portaled/index.md';

<Portaled />

## Standard

Pridaním atribútu `standard` sa zobrazí Select v štýle štandardného HTML selectu.

import Standard from '@site/static/usage/v1/select/standard/index.md';

<Standard />

## Dlhé texty

Single-select režim zobrazuje vybranú hodnotu v samostatnom textovom wrapperi s ellipsis. Dlhý názov položky preto nerozťahuje input a ostáva v jednej línii so start/end slotmi, clear tlačidlom aj šípkou.
Vo viacnásobnom režime zostávajú vybrané chipy v stĺpci hodnoty pred clear tlačidlom, end slotom a šípkou. Dlhé chip labely sa skracujú namiesto toho, aby vytláčali ovládacie prvky mimo riadku.

Pri možnostiach s vlastnou akciou v `slot="end"` držte akciu ako samostatný prvok, napríklad `wje-button only-icon`. `wje-option` pri dlhých textoch zalamuje obsah a slot `end` drží oddelene od labelu.

## Lazy načítavanie

Pridaním atribútu `lazy` sa načítajú možnosti len vtedy, keď je to potrebné. To môže byť užitočné pri veľkých množstvách možností alebo pri načítavaní z externých zdrojov.

import Lazy from '@site/static/usage/v1/select/lazy/index.md';

<Lazy />

## Find

Pridaním atribútu `find` sa zobrazí vstupné pole, ktoré umožňuje používateľovi vyhľadávať možnosti v zozname. Používateľ môže zadať text a zoznam sa automaticky filtruje podľa zadaného textu.

import Find from '@site/static/usage/v1/select/find/index.md';

<Find />

## Lazy search

Pri kombinácii `lazy` a `find` môžete vyhľadávať už počas načítavania prvej stránky. Pri vzdialenom vyhľadávaní nový dotaz nahradí predchádzajúcu požiadavku.
V režime `multiple` ostávajú vybrané položky zachované aj vtedy, keď výsledky lazy vyhľadávania dočasne nahradia aktuálne vykreslené možnosti. Select si preto drží hodnotu, chipy aj formulárové dáta zosynchronizované počas vyhľadávania.

import Autocomplete from '@site/static/usage/v1/select/lazy-search/index.md';

<Autocomplete />


## Obnovenie formulára

Volanie `form.reset()` obnoví pôvodný výber. Pri `multiple` získate každú hodnotu samostatne pomocou `new FormData(form).getAll(name)`.

## Kedy použiť

Použite `wje-select`, keď používateľ zadáva hodnotu, vyberá možnosti alebo vykonáva akciu vo formulári.

## Kedy nepoužiť

Nepoužívajte ho len ako vizuálny dekoratívny prvok bez interakcie. V takom prípade uprednostnite prezentačné komponenty.

## Prístupnosť

Pomenujte pole cez `label`, napríklad `label="Krajina"`. Ak už formulár obsahuje popis, prepojte ho cez `<label for="…">` alebo `aria-labelledby`. Bez viditeľného popisu použite `aria-label`. Select priradí názov aj vnútorným vstupom pre zobrazenie hodnoty a validáciu. `placeholder` používajte ako pomôcku pri výbere.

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
