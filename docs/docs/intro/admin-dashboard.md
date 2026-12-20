---
title: Forma – šablóna administrácie obchodu
description: Vyskúšajte si bezplatnú šablónu administrácie s WJ Elements. Obsahuje graf tržieb, objednávky, zákazníkov, produkty a export do CSV.
sidebar_label: Admin Dashboard
image: /img/forma-dashboard.png
---

Forma je bezplatná šablóna v čistom JavaScripte s Vite. Pracuje s fiktívnymi údajmi o predaji nábytku. Na vyskúšanie stačí prehliadač.

[**Otvoriť živú ukážku**](https://lencys.github.io/wj-elements-admin-dashboard/) · [Vytvoriť projekt zo šablóny](https://github.com/lencys/wj-elements-admin-dashboard/generate) · [Upraviť v StackBlitzi](https://stackblitz.com/github/lencys/wj-elements-admin-dashboard?file=src%2Fmain.js)

[![Prehľad tržieb, predajných kanálov a objednávok vo Forme](/img/forma-dashboard.png)](https://lencys.github.io/wj-elements-admin-dashboard/)

## Ako platba zmení tržby

1. Na obrazovke **Overview** si pozrite tržby za posledných 30 dní.
2. V menu vyberte **Pending** a kliknite na riadok objednávky **ORD-10427**.
3. V bočnom paneli zmeňte stav na **Paid** a kliknite na **Save changes**.
4. Vráťte sa na **Overview**. Tržby stúpli o 269 USD. Pôvodný stav obnovíte cez **Reset demo** v päte stránky.

V prehľade sa porovnávajú dve rovnako dlhé obdobia. Tržby zahŕňajú iba zaplatené objednávky. Export CSV rešpektuje filtre aj zoradenie a obsahuje výsledky zo všetkých strán.

## Lokálne spustenie

Použite Node.js 24. Ak ste cez **Use this template** vytvorili vlastný repozitár, v prvom príkaze použite jeho adresu.

```sh
git clone https://github.com/lencys/wj-elements-admin-dashboard.git
cd wj-elements-admin-dashboard
npm ci
npm run dev
```

Vite vypíše lokálnu adresu. Príkaz `npm test` spustí testy výpočtov a exportu. Príkaz `npm run build` pripraví priečinok `dist` na statický hosting.

## Kde začať s úpravami

- V [src/main.js](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/main.js) nájdete navigáciu a obsluhu udalostí. Riadok otvorí [bočný panel](../api/sliding-container.md). Stav objednávky mení [výberové pole](../api/select.md).
- [src/views.js](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/views.js) obsahuje HTML tabuľky, [karty](../api/card.md) a [stránkovanie](../api/pagination.md). Grafy v `src/charts.js` používajú SVG.
- [src/data.js](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/data.js) pripraví objednávky za 180 dní. Sumy sú v amerických centoch. Pri napojení na vlastné API nahraďte zdroj údajov aj lokálne ukladanie zmien.
- Farby, rozloženie a tmavú tému upravíte v [src/style.css](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/style.css) pomocou [CSS premenných](../theming/css-variables.md).

[Zdrojový kód a licencia MIT](https://github.com/lencys/wj-elements-admin-dashboard)
