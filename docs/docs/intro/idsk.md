---
title: Lipový Brod – web mesta v štýle IDSK
description: Vyskúšajte si web fiktívneho mesta Lipový Brod. Pozrite si 58 ukážok podľa IDSK 3.2.0, upravte farby témy a preskúmajte krokovník rezervácie.
sidebar_label: IDSK
image: /img/idsk-lipovy-brod.png
---

Na webe fiktívneho mesta **Lipový Brod** si môžete vyhľadať službu, rezervovať návštevu úradu alebo nahlásiť poruchu. Šablóna ukazuje, ako prispôsobiť WJ Elements podľa [dizajnového systému IDSK](https://idsk.gov.sk/) vo verzii 3.2.0.

[**Otvoriť web mesta**](https://lencys.github.io/wj-elements-idsk/) · [Katalóg ukážok](https://lencys.github.io/wj-elements-idsk/pages/katalog.html) · [Stiahnuť ZIP](https://github.com/lencys/wj-elements-idsk/archive/refs/heads/main.zip) · [Článok na DEV.to (EN)](https://dev.to/lencys/how-far-can-css-take-a-web-component-i-tried-it-with-slovakias-idsk-design-system-k3)

[![Úvodná stránka Lipového Brodu s vyhľadávaním a prehľadom služieb](/img/idsk-lipovy-brod.png)](https://lencys.github.io/wj-elements-idsk/)

Ide o neoficiálnu ukážku. [Rozdiely oproti IDSK](https://lencys.github.io/wj-elements-idsk/pages/rozdiely.html) vysvetľujú, kde sa vzhľad alebo správanie líši od predlohy. Pri vypĺňaní formulárov používajte vymyslené údaje.

## Nájdite ukážku podľa čísla vo Figme

V menu **Ukážky IDSK → Všetky ukážky** nájdete [32 komponentov](https://lencys.github.io/wj-elements-idsk/pages/komponenty.html), [16 vzorov](https://lencys.github.io/wj-elements-idsk/pages/vzory.html) a [10 šablón stránok](https://lencys.github.io/wj-elements-idsk/pages/sablony.html). Do poľa **Vyhľadať ukážku** zadajte názov alebo číslo z [knižnice vo Figme](https://www.figma.com/community/file/1715011944034601606/idsk-3-2-0).

Skúste `1.26` a otvorte [Krokovník](https://lencys.github.io/wj-elements-idsk/pages/krokovnik.html). Keď vyberiete iný krok, zoznam sa automaticky zbalí. V hlavičke uvidíte číslo aktuálneho kroku a ukazovateľ priebehu.

## Ako funguje krokovník v rezervácii

V [rezervácii návštevy](https://lencys.github.io/wj-elements-idsk/pages/rezervacia.html) má každý krok vlastnú stránku. V súbore [pages/rezervacia.html](https://github.com/lencys/wj-elements-idsk/blob/main/pages/rezervacia.html) sú kroky zapísané ako odkazy.

```html
<idsk-stepper current="1">
    <a href="rezervacia.html">Údaje o návšteve</a>
    <a href="sprievod.html">Sprievod na úrade</a>
    <a href="kontrola.html">Zhrnutie</a>
</idsk-stepper>
```

Atribút `current` určuje aktívny krok od čísla 1. Na druhej stránke má hodnotu `2`. Vlastný komponent [`idsk-stepper`](https://github.com/lencys/wj-elements-idsk/blob/main/components/idsk-stepper/stepper.js) v Shadow DOM spája [`wje-accordion`](../api/accordion.md) na rozbalenie zoznamu a [`wje-progress-bar`](../api/progress-bar.md) na zobrazenie priebehu. Cieľové adresy aj názvy krokov meníte priamo v HTML.

## Upravte si tému

Rozbaľte ZIP a otvorte `index.html` v prehliadači. Šablóna sa spúšťa bez zostavovania a lokálneho servera. Na načítanie WJ Elements 0.14.4 z jsDelivr potrebujete internetové pripojenie.

1. Na stránke [Štýly a ikony](https://lencys.github.io/wj-elements-idsk/pages/styly.html) nájdite [dizajnový token](../theming/design-tokens.mdx) `--wje-color-primary-6` s hodnotou `#6ea3f9`.
2. V lokálnom súbore [css/light.css](https://github.com/lencys/wj-elements-idsk/blob/main/css/light.css) zmeňte jeho hodnotu. Súbor nahrádza svetlú tému z CDN a obsahuje farby, písmo, medzery aj nastavenia komponentov.
3. Otvorte lokálnu stránku `pages/styly.html` a po každej úprave ju obnovte. Tabuľky čítajú hodnoty priamo z CSS. Pri zmene šírky okna uvidíte aj zmeny responzívnych hodnôt.

Rozloženie stránky a štýly nadpisov nájdete v [css/styles.css](https://github.com/lencys/wj-elements-idsk/blob/main/css/styles.css). Nastavenia konkrétnych variantov komponentov sú v [css/custom.css](https://github.com/lencys/wj-elements-idsk/blob/main/css/custom.css).

Pred zverejnením vlastného webu si prečítajte [poznámky k použitým prvkom](https://github.com/lencys/wj-elements-idsk#credits). V hlavičke aj päte nahraďte štátny znak vlastným logom.

[Zdrojový kód a licencia MIT](https://github.com/lencys/wj-elements-idsk)
