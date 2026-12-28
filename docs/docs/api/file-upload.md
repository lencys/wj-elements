---
title: 'FileUpload'
---

import Props from '@ionic-internal/component-api/v1-sk/file-upload/props.md';
import Events from '@ionic-internal/component-api/v1-sk/file-upload/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/file-upload/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/file-upload/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/file-upload/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/file-upload/slots.md';

<head>
  <title>FileUpload | Nahrávanie súborov pre webové aplikácie</title>
  <meta
    name="description"
    content="Výber príloh, limity veľkosti a počtu súborov a odstránenie prílohy pred odoslaním pomocou wje-file-upload."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

`wje-file-upload` umožňuje vybrať súbory z disku alebo ich pretiahnuť na stránku. Pri prílohách formulára môžete počkať s nahrávaním, kým používateľ skontroluje výber.

## Základné použitie

Atribút `accepted-types="image/*"` povoľuje obrázky. Po výbere sa nahrávanie spustí automaticky. Vlastný server nastavíte cez `upload-url`, predvolená cesta je `/upload`.

import Basic from '@site/static/usage/v1/file-upload/basic/index.md';

<Basic />

Slot `button` nahradí obsah existujúceho tlačidla. Vložte doň text alebo ikonu. Pri samotnej ikone nastavte prístupný názov cez `label`. Bez slotu sa zobrazí `label` alebo lokalizovaný text. Fokus tlačidla môžete upraviť cez `::part(upload-button-native):focus-visible`.

## Odstránenie pred odoslaním

Po výbere jednej prílohy ukážka nastaví `upload.disabled = true`. Atribút `disabled` zablokuje výber, pretiahnutie aj pridávanie cez `addFilesToQueue()`. Existujúce prílohy zostanú v poradí. Pri `auto-process-files="false"` ich môžete odoslať cez `uploadFiles()`. Ukážka nič neodosiela.

Ak má tlačidlo výberu súborov pri deaktivácii fokus, okamžite ho stratí. Fokus iného poľa sa nezmení. Po opätovnom povolení môžete tlačidlo ovládať klávesom Enter alebo medzerníkom.

Tlačidlo **Remove** patrí ukážke. Volá `removeFile(file)` s pôvodným objektom `File` z `event.detail[0]` udalosti `wje-file-upload:files-added`. Ak súbor ešte čaká, metóda vráti `true`, uvoľní miesto v limite `max-files` a vyšle `wje-file-upload:file-removed`. Ukážka potom nastaví `upload.disabled = false` a môžete vybrať rovnaký súbor znova. Pri už odosielanom alebo odoslanom súbore metóda vráti `false`.

import Queue from '@site/static/usage/v1/file-upload/queue/index.md';

<Queue />

## Validačné chyby

Limit `max-files` sa kontroluje pri výbere. Zahŕňa čakajúce, práve nahrávané aj nahrané súbory. Typ a veľkosť sa kontrolujú až pri spustení nahrávania. Pri manuálnom výbere môžete zavolať `assertFilesValid(file)` skôr a zachytiť prípadnú výnimku.

Texty sa berú z lokalizačných kľúčov `wj.file.upload.error.invalid.type`, `wj.file.upload.error.file.too.large`, `wj.file.upload.error.max.files` a `wj.file.upload.error.generic`.
Chybový blok je dostupný cez CSS shadow part `error-message`, takže ho môžete zladiť s dizajnom formulára bez zásahu do logiky uploadu.

## Odosielanie súborov

Hodnotu `upload-url` nastavte v aplikácii na dôveryhodný server. Vstavané nahrávanie prijíma relatívne adresy a URL s protokolom HTTP alebo HTTPS bez prihlasovacích údajov. V produkcii používajte HTTPS. Server musí overiť oprávnenia, obsah, veľkosť a typ súboru aj vtedy, keď súbor prešiel kontrolami v prehliadači.

Pri `to-chunk` zadajte `chunk-size` ako kladný celý počet bajtov. Predvolená hodnota je 1 048 576. Neplatná veľkosť časti alebo prázdny súbor v tomto režime vyvolá `wje-file-upload:error` ešte pred odoslaním.

Komponent posiela časti jedného súboru postupne ako `multipart/form-data`. Pole `file` obsahuje pôvodné bajty časti. Polia `chunkIndex` (od nuly), `totalChunks` a `fileName` určujú poradie, počet častí a pôvodný názov. Na serveri spojte bajty podľa `chunkIndex` bez prevodu na text. Priebeh `uploaded` sa zvýši po úspešnej odpovedi na každú časť.

Server má po prijatí celého súboru alebo poslednej časti vrátiť úspešný stav HTTP a platný JSON. Chyba prenosu, neúspešný stav HTTP alebo neplatný výsledný JSON vyvolá `wje-file-upload:error`. Komponent zastaví ďalšie časti daného súboru a neoznámi úspech dávky. Pri vlastnej funkcii `uploadFunction` zodpovedá za kontrolu cieľa a odpovede aplikácia.

## S ikonou

Komponent `wje-icon` v predvolenom slote dopĺňa pokyny nad tlačidlom výberu. Atribút `accepted-types="mp4"` obmedzí nahrávanie na videá MP4.

import Icon from '@site/static/usage/v1/file-upload/icon/index.md';

<Icon />

## Atribúty a vlastnosti

<Props />

## Udalosti

Udalosti `wje-file-upload:*` sa šíria k rodičom aj cez hranice Shadow DOM (`bubbles: true`, `composed: true`). Pri pridaní je v `detail` zoznam súborov, pri odobratí samotný objekt `File`.

<Events />

## Metódy

<Methods />

## CSS tieňové časti

<Parts />

## CSS vlastné premenné

<CustomProps />

## Sloty

<Slots />
