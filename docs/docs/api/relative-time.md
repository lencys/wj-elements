---
title: 'Relative Time'
---

import Props from '@wje-internal/component-api/v1-sk/relative-time/props.md';
import Methods from '@wje-internal/component-api/v1-sk/relative-time/methods.md';
import Parts from '@wje-internal/component-api/v1-sk/relative-time/parts.md';
import EncapsulationPill from '@components/page/api/EncapsulationPill';

<head>
  <title>Relative Time | Čas od udalosti alebo do jej začiatku</title>
  <meta name="description" content="Komponent wje-relative-time zobrazuje rozdiel medzi zadaným dátumom a aktuálnym časom vo zvolenom jazyku." />
</head>

<EncapsulationPill type="shadow" />

`wje-relative-time` zobrazí čas od udalosti alebo do jej začiatku, napríklad „pred 3 minútami“ alebo „zajtra“. Pri termínoch, pri ktorých záleží na presnom čase, pridajte aj dátum a čas.

## Základné použitie

V ukážke označujú časová pečiatka v sekundách a dátum vo formáte ISO rovnaký okamih. Atribút `lang="sk-sk"` zmení jazyk výstupu na slovenčinu. Bez `date` komponent použije aktuálny čas. Pri neplatnom dátume zostane text prázdny.

import Basic from '@site/static/usage/v1/relative-time/basic/index.md';

<Basic />

Text sa prepočíta pri zmene `date` alebo `lang`. Ak má údaj priebežne zobrazovať uplynutý čas, pravidelné obnovenie cez `refresh()` zabezpečí aplikácia.

## Atribúty a vlastnosti

<Props />

## Metódy

<Methods />

## CSS tieňové časti

<Parts />
