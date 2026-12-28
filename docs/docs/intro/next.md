---
title: Ďalšie kroky
---

<head>
  <title>Ďalšie kroky | Vývoj s WebJET Elements</title>
  <meta
    name="description"
    content="Pokračujte po inštalácii odporúčanými krokmi pre implementáciu WebJET Elements."
  />
</head>

## Ďalšie kroky pre vývojárov

Po inštalácii pokračujte týmto postupom:

1. Načítajte WebJET štýly a balík komponentov v entry pointe aplikácie.
2. Vyberte pilotnú obrazovku a nahraďte jeden existujúci UI blok WebJET komponentmi.
3. Nastavte spoločné témy a tokeny (farby, spacing, typografia) pred širším rolloutom.
4. Doplňte komponentové testy pre interakčné stavy a prístupnosť.

## Údaje od používateľov a z API {#content-safety}

**Obyčajný text** odovzdávajte bez HTML kódovania. Značky sa zobrazia doslova v nadpisoch Dialog a Toast (`headline`), v popise Textarea (`label`), v pomocnom texte Select pri viacnásobnom výbere (`placeholder`), v názve OrgChartGroup (`title`) a v poliach `body` a `status.name` na [Kanbane](../api/kanban.md).

**Formátované HTML** prijíma [Tooltip](../api/tooltip.md) cez `content` a `beforeShow()` a [Stepper](../api/stepper.md) cez reťazec v `renderStepContent()`. DOMPurify zachováva základné formátovanie, zoznamy, tabuľky, odkazy, obrázky a prvky `wje-badge`, `wje-icon`, `wje-img` a `wje-status`. Vložené štýly, obsluhy udalostí v atribútoch a formulárové prvky odstráni.

**Šablóny a DOM** vytvára aplikácia. Knižnica dôveruje reťazcom z `WJElement.draw()` a `renderSkeleton()`, štruktúre šablóny [Infinite Scroll](../api/infinite-scroll.md), obsahu slotov aj uzlom z vlastných funkcií. V šablóne používajte `{{user.name}}`, vo vlastnom vykresľovaní priraďte údaje cez `textContent`. Pri migrácii presuňte formátovanie z dát do šablóny a interaktívne prvky vytvárajte cez DOM.

### Adresy a zdroje

Komponenty s kontrolou URL prijímajú relatívne adresy na HTTP(S) stránkach a adresy HTTP(S) bez prihlasovacích údajov.

| Použitie | Ďalšie povolené zdroje |
| --- | --- |
| API a odosielanie súborov | Žiadne |
| Odkazy | `mailto:`, `tel:` |
| Obrázky | `blob:` a dátové URL pre PNG, JPEG, GIF, WebP, AVIF, BMP a ICO |
| [Ikony](../api/icon.md) | `blob:` a `data:image/svg+xml` |

Aj alternatívne knižnice ikon používajú vyčistené statické SVG. Animácie, vložené štýly a externé odkazy v SVG sa odstránia. Farby definujte cez atribúty `fill` a `stroke` alebo cez `::part(svg)`.

Aplikácia určuje povolené domény, adresy API a funkcie na vyhľadanie ikon. V CSP obmedzte `connect-src` pre API a načítanie ikon a `img-src` pre obrázky. Server musí overiť oprávnenia, údaje formulárov aj obsah a veľkosť súborov.

## Odporúčané začiatky

- Základné nastavenie a integrácia balíka: [Inštalácia WebJET Elements](./install.md)
- Príprava prostredia a toolchain: [Konfigurácia prostredia](./environment.md)
- Katalóg komponentov pre plánovanie migrácie: [Komponenty](/components)
