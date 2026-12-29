---
title: 'Relative Time'
---

import Props from '@wje-internal/component-api/v1/relative-time/props.md';
import Methods from '@wje-internal/component-api/v1/relative-time/methods.md';
import Parts from '@wje-internal/component-api/v1/relative-time/parts.md';
import EncapsulationPill from '@components/page/api/EncapsulationPill';

<head>
  <title>Relative Time | Time since or until an event</title>
  <meta name="description" content="Use wje-relative-time to display the difference between a date and the current time in the selected language." />
</head>

<EncapsulationPill type="shadow" />

`wje-relative-time` displays the time since or until an event, such as “3 minutes ago” or “tomorrow”. Include the exact date and time alongside it for time-sensitive deadlines.

## Basic usage

The timestamp in seconds and the ISO date in this example represent the same instant. Setting `lang="sk-sk"` displays the result in Slovak. Omitting `date` uses the current time. An invalid date leaves the text empty.

import Basic from '@site/static/usage/v1/relative-time/basic/index.md';

<Basic />

Changing `date` or `lang` recalculates the text. If the label needs to stay current as time passes, schedule regular calls to `refresh()` in your application.

## Attributes and properties

<Props />

## Methods

<Methods />

## CSS shadow parts

<Parts />
