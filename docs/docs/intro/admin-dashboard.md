---
title: Forma – šablóna administrácie obchodu
description: Stiahnite si bezplatnú šablónu s WJ Elements a otvorte index.html priamo v prehliadači. Vyskúšajte si zľavu na produkt aj zmenu stavu objednávky.
sidebar_label: Admin Dashboard
image: /img/forma-dashboard.png
---

Forma je bezplatná šablóna administrácie fiktívneho obchodu s nábytkom. Napísali sme ju v čistom JavaScripte. Spustíte ju bez inštalácie nástrojov, zostavovania projektu či lokálneho servera.

[**Otvoriť živú ukážku**](https://lencys.github.io/wj-elements-admin-dashboard/) · [Vytvoriť projekt zo šablóny](https://github.com/lencys/wj-elements-admin-dashboard/generate)

[![Prehľad tržieb, predajných kanálov a objednávok vo Forme](/img/forma-dashboard.png)](https://lencys.github.io/wj-elements-admin-dashboard/)

## Spustenie z disku

1. [Stiahnite si ZIP](https://github.com/lencys/wj-elements-admin-dashboard/archive/refs/heads/main.zip) a rozbaľte celý archív.
2. V rozbalenom priečinku otvorte `index.html` v Chrome. Na načítanie WJ Elements 0.12.0 z CDN potrebujete internetové pripojenie.
3. V súbore `index.html` zmeňte názov obchodu **Forma** vedľa loga. Uložte súbor a obnovte stránku.

Ak chcete šablónu zverejniť, skopírujte obsah priečinka na statický hosting. Zachovajte štruktúru priečinkov.

Ak chcete začať jedným komponentom, otvorte [posuvník zľavy](https://lencys.github.io/wj-elements-admin-dashboard/examples/discount.html). Celý príklad je v súbore [examples/discount.html](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/examples/discount.html).

## Vytvorte zľavu na kreslo

1. V časti **Products** otvorte [Cove lounge chair](https://lencys.github.io/wj-elements-admin-dashboard/#/products/cove-lounge-chair). Vďaka komponentu [`wje-router`](../api/router.md) má každý produkt vlastnú adresu.
2. Kliknite na **Create promotion**. V [dialógovom okne](../api/dialog.md) nastavte [posuvníkom](../api/slider.md) zľavu 20 %. Cena v náhľade klesne z 269 USD na 215,20 USD.
3. Vyberte [farbu štítku](../api/color-picker.md). Môžete pridať aj [vlastnú fotografiu](../api/file-upload.md). Obrázok zostane v prehliadači.
4. Kliknite na **Save promotion**. Uloženie potvrdí [`wje-toast`](../api/toast.md). Zľava zostane uložená iba v tejto karte prehliadača. Existujúce objednávky sa nezmenia.

V časti **Frequently asked questions** kliknite na **What does a promotion change?** Komponent [`wje-accordion`](../api/accordion.md) rozbalí odpoveď priamo na stránke produktu.

## Skontrolujte tržby po zaplatení

1. Na obrazovke **Overview** si pozrite tržby za posledných 30 dní.
2. V menu vyberte **Pending** a kliknite na riadok objednávky **ORD-10427**. Zákazník si kreslo objednal ešte za pôvodnú cenu.
3. V [bočnom paneli](../api/sliding-container.md) zmeňte [stav platby](../api/select.md) na **Paid** a kliknite na **Save changes**.
4. Vráťte sa na **Overview**. Tržby stúpli o 269 USD. Pôvodný stav obnovíte cez **Reset demo** v päte stránky.

## Kde začať s úpravami

- V [src/product.js](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/product.js) upravíte [kartu produktu](../api/card.md) a otázky v sekcii FAQ.
- [src/offer.js](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/offer.js) obsahuje formulár zľavy a výpočet ceny v náhľade.
- [src/data.js](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/data.js) pripraví objednávky za 180 dní. Sumy sú v amerických centoch.
- V [src/style.css](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/style.css) upravíte farby aj tmavú tému pomocou [CSS premenných](../theming/css-variables.md).

[Zdrojový kód a licencia MIT](https://github.com/lencys/wj-elements-admin-dashboard)
