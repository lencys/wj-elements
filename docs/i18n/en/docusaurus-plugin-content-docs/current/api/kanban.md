---
title: 'Kanban'
---

import Props from '@ionic-internal/component-api/v1-sk/kanban/props.md';
import Events from '@ionic-internal/component-api/v1-sk/kanban/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/kanban/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/kanban/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/kanban/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/kanban/slots.md';

<head>
  <title>Kanban | Element showing the full Kanban board</title>
  <meta
    name="description"
    content="Komponent Kanban je element zobrazujúci plnoohodnotnú Kanban tabuľu. Tá umožňuje spravovať úlohy a projekty pomocou vizuálneho rozhrania."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The `Kanban` component is an element that displays a full-size Kanban table. It allows you to manage tasks and projects using a visual interface.

The Kanban board is divided into columns, with each column representing a specific process phase or task category.
Tasks are displayed as tabs that can be moved between columns to set and track their current status.

## Basic use

The demonstration represents kanban in its basic structure, i.e. with columns and cards without further extensions.

import Basic from '@site/static/usage/v1/kanban/basic/index.md';

<Basic />

## When to use

Use `wje-kanban` when you want to solve a given UI problem consistently within the WebJET design system.

## When not to use

Do not use a component outside of its responsibility; in an atypical case, prefer to assemble multiple smaller components.

## Accessibility

Check keyboard controls, focus states, contrast and clear naming of interactive elements.

## Recommended practices

- Prefer API component over manual DOM interventions.
- Stick to design tokens and consistent naming conventions.
- Before deployment, test the component in real data scenarios.

## Attributes and properties

<Props />

## Events

<Events />

## Methods

<Methods />

## CSS shadow parts

<Parts />

## CSS custom variables

<CustomProps />

## Slots

<Slots />
