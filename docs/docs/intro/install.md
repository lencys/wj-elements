---
title: Inštalácia cez npm alebo CDN
description: Nainštalujte wj-elements cez npm alebo načítajte knižnicu z CDN. Skopírujte si funkčný príklad s tlačidlom a nastavte cestu k ikonám.
sidebar_label: Inštalácia
---

Ak už používate Vite, webpack alebo Rollup, nainštalujte si balík cez npm. Na vyskúšanie v samostatnom HTML súbore stačí [ukážka s CDN](#cdn).

## Inštalácia cez npm

Po [nastavení Node.js a npm](environment.md) spustite v priečinku projektu inštalačný príkaz.

```shell
npm install wj-elements
```

Pri načítaní celej knižnice vo verzii 0.13.1 sa hneď registrujú preklady. Nasledujúci skript vložte do hlavičky stránky **pred** načítaním modulu. Ak mapa prekladov už existuje, skript ju zachová. Pre vstavané preklady nastavte jazyk stránky na `sk-sk` alebo `en-gb`.

```html
<script>window.translations ??= new Map();</script>
```

Vo vstupnom súbore aplikácie načítajte komponenty, svetlú tému a spoločné štýly.

```js
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';
```

Do HTML pridajte tlačidlo. Import knižnice zaregistruje značku `wje-button` v prehliadači.

```html
<wje-button color="primary">Potvrdiť</wje-button>
```

Ak chcete použiť aj [tmavú tému](../theming/basics.md), pridajte `import 'wj-elements/dark.css';`.

## Načítanie z CDN {#cdn}

Uložte nasledujúci príklad ako `index.html` a otvorte ho v prehliadači s pripojením na internet. Zobrazí sa rovnaké tlačidlo ako v príklade s npm.

```html
<!doctype html>
<html lang="sk-sk">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>WJ Elements</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/wj-elements@0.13.1/dist/light.css" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/wj-elements@0.13.1/dist/styles.css" />
    <script>window.translations ??= new Map();</script>
    <script type="module" src="https://cdn.jsdelivr.net/npm/wj-elements@0.13.1/dist/wje-master.js"></script>
  </head>
  <body>
    <wje-button color="primary">Potvrdiť</wje-button>
  </body>
</html>
```

Pri aktualizácii zmeňte verziu vo všetkých troch adresách. Súbor `styles.css` na CDN zodpovedá importu `wj-elements/style.css` cez npm.

## Ikony a ďalšie súbory

Pri načítaní z CDN knižnica odvodí cestu k súborom z adresy modulu. Ak chcete nastaviť inú cestu, pridajte na značku `script` atribút `data-base-path`.

Ak súbory hostujete sami, skopírujte priečinok `dist/assets` z balíka na webový server. Ak je dostupný na adrese `/vendor/wj-elements/dist/assets/`, vo vstupnom súbore aplikácie nastavte cestu k nadradenému priečinku.

```js
import { setBasePath } from 'wj-elements';

setBasePath('/vendor/wj-elements/dist');
```

Z tejto cesty sa načítavajú napríklad ikony a animácia načítavania obrázka `/vendor/wj-elements/dist/assets/img/image-loader.gif` pre `wje-img`.
