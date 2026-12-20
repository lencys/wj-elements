---
title: Webové komponenty pre firemné aplikácie
description: Vyskúšajte vyše 90 webových komponentov WJ Elements v HTML, Reacte alebo Vue. Zostavte organizačnú štruktúru z dát vo formáte JSON a upravte si živú ukážku.
sidebar_label: Úvod
slug: /
hide_table_of_contents: true
---

import Link from '@docusaurus/Link';
import DocsCards from '@components/global/DocsCards';
import OrgChartExample from '@site/static/usage/v1/orgchart/json/index.md';

<head>
  <script type="module" src="/wje-set-base-path.js"></script>
  <script type="module" src="/wje-elementy/wje-master.js"></script>
  <link rel="stylesheet" href="/wje-elementy/light.css" />
  <link rel="stylesheet" href="/wje-elementy/dark.css" />
  <link rel="stylesheet" href="/wje-elementy/styles.css" />
</head>

Zostavte si administráciu z vyše 90 webových komponentov. Rovnaké HTML značky môžete použiť v čistom JavaScripte, Reacte aj Vue.

Začnite s [bezplatnou šablónou administrácie Forma](intro/admin-dashboard.md) alebo si vyskúšajte jeden komponent nižšie.

Vyskúšajte si filtrovanie [organizačnej štruktúry](api/orgchart.md) podľa tímu. Nového kolegu pridáte úpravou súboru `team.json` v StackBlitzi.

<p>
  <wje-button color="primary" href="https://elements.webjet.sk/usage/v1/orgchart/json/demo.html">Zobraziť ukážku</wje-button>{' '}
  <wje-button fill="outline" color="primary" href="https://stackblitz.com/github/lencys/wj-elements/tree/main/examples/orgchart?file=team.json">Upraviť v StackBlitzi</wje-button>
</p>

<intro-end />

<OrgChartExample />

<DocsCards className="getting-started">
  <Link to="/intro/install/">
    <wje-card>
      <wje-card-header>
        <wje-icon name="world-download" size="large"></wje-icon>
        <wje-card-title>Inštalácia</wje-card-title>
      </wje-card-header>
      <wje-card-content>
        <p>Pridajte prvý komponent cez npm alebo priamo do HTML cez CDN.</p>
      </wje-card-content>
    </wje-card>
  </Link>
  <Link to="/components/">
    <wje-card>
      <wje-card-header>
        <wje-icon name="layout-dashboard" size="large"></wje-icon>
        <wje-card-title>Komponenty</wje-card-title>
      </wje-card-header>
      <wje-card-content>
        <p>Prezrite si ukážky a skopírujte si kód pre JavaScript, React alebo Vue.</p>
      </wje-card-content>
    </wje-card>
  </Link>
  <Link to="/api/layout/">
    <wje-card>
      <wje-card-header>
        <wje-icon name="layout" size="large"></wje-icon>
        <wje-card-title>Rozloženie stránky</wje-card-title>
      </wje-card-header>
      <wje-card-content>
        <p>Zostavte stránku s hlavičkou, bočným panelom a hlavnou časťou.</p>
      </wje-card-content>
    </wje-card>
  </Link>
  <Link to="/theming/basics/">
    <wje-card>
      <wje-card-header>
        <wje-icon name="brush" size="large"></wje-icon>
        <wje-card-title>Témy a štýly</wje-card-title>
      </wje-card-header>
      <wje-card-content>
        <p>Prispôsobte farby a písmo vo svetlej aj tmavej téme pomocou CSS premenných.</p>
      </wje-card-content>
    </wje-card>
  </Link>
</DocsCards>

## Ďalšie príklady

- Pri [výbere z dlhého zoznamu](api/select.md) zapnite vyhľadávanie atribútom `find`. Ak zoznam presahuje okraj dialógu, atribút `portaled` zabráni jeho orezaniu.
- [Strom priečinkov](api/tree.md) poskladajte z vnorených prvkov `wje-tree-item`. Pomocou `::part(toggle)` upravíte ovládací prvok na rozbalenie vetvy.

## Licencia

[Knižnica WJ Elements](https://github.com/lencys/wj-elements) je dostupná pod licenciou MIT. Na obsah dokumentácie sa vzťahuje licencia [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0).
