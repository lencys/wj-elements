---
sidebar_label: Ako prispieť
---

# Ako prispieť do WJ Elements

Pri podozrení na bezpečnostnú chybu postupujte podľa [pokynov na súkromné hlásenie](https://github.com/lencys/wj-elements/blob/main/SECURITY.md). Podrobnosti nezverejňujte v diskusii ani v pull requeste.

## Hlásenie chyby alebo návrh funkcie

Najprv vyhľadajte podobné hlásenie v [Issues projektu WJ Elements](https://github.com/lencys/wj-elements/issues). Ak ho nenájdete, [vytvorte nové hlásenie](https://github.com/lencys/wj-elements/issues/new).

Pri chybe uveďte verziu `wj-elements`, prehliadač a jeho verziu, kroky na zopakovanie chyby a rozdiel medzi očakávaným a skutočným výsledkom. Priložte krátku ukážku s vymyslenými údajmi. Pri chybe v dokumentácii pridajte odkaz na stránku a jazykovú verziu.

Pri návrhu funkcie opíšte, čo má používateľ dokázať a ktoré správanie komponentu by mu v tom pomohlo.

## Úprava komponentu

Vytvorte pracovnú vetvu z `main` v [repozitári WJ Elements](https://github.com/lencys/wj-elements). Použite verziu Node.js zo súboru `.nvmrc` a v koreňovom adresári spustite tieto príkazy.

```sh
npm ci
npm run build
npm run dev
```

Upravte komponent v `packages/` a doplňte regresný test. Zmenu správania ukážte v lokálnom deme v `demo/components/` aj vo verejnom príklade v `docs/static/usage/v1/`. Aktualizujte [slovenskú aj anglickú dokumentáciu](https://github.com/lencys/wj-elements/blob/main/docs/CONTRIBUTING.md).

## Overenie a pull request

Testy komponentov používajú súbory v `dist/`. Po úprave zdrojov spustite v druhom termináli `npm run build`, `npm run lint` a `npm test`. Ďalšie testy a postup na zostavenie oboch jazykových verzií nájdete v [návode k dokumentácii](https://github.com/lencys/wj-elements/blob/main/docs/README.md#build-and-verification).

V pull requeste do vetvy `main` opíšte zmenu, jej vplyv na existujúce aplikácie a výsledky testov. Pri diskusii dodržiavajte [pravidlá správania](coc.md).
