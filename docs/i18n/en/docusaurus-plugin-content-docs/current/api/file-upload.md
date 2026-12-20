---
title: 'FileUpload'
---

import Props from '@ionic-internal/component-api/v1-sk/file-upload/props.md';
import Events from '@ionic-internal/component-api/v1-sk/file-upload/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/file-upload/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/file-upload/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/file-upload/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/file-upload/slots.md';

<head>
  <title>FileUpload | File Upload for Web Apps</title>
  <meta
    name="description"
    content="Komponent FileUpload poskytuje univerzálnu funkciu nahrávania súborov pre webové aplikácie. Podporuje prispôsobiteľné atribúty, ako sú povolené typy súborov, veľkosť častí alebo tiež."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The FileUpload component provides a universal file upload function for web applications. It supports customizable attributes such as allowed file types, part size or also maximum file size, along with drag-and-drop methods and traditional file selection.

## Basic usage

The sample represents the basic flow of uploading files without additional modifications. This is a good start for understanding both the structure and the behavior of the component.

import Basic from '@site/static/usage/v1/file-upload/basic/index.md';

<Basic />

## Validation errors

When the file type is unsupported, a file is too large, or the maximum file count is exceeded, the component shows a readable message directly in the dropzone.
Messages use the `wj.file.upload.error.invalid.type`, `wj.file.upload.error.file.too.large`, `wj.file.upload.error.max.files`, and `wj.file.upload.error.generic` localization keys.
The error block is exposed through the `error-message` CSS shadow part, so it can be styled with the rest of the form without changing upload logic.

## With the icon

The preview replaces the thumbnail with an icon, which is especially useful for file types that don't have a meaningful preview image.

import Icon from '@site/static/usage/v1/file-upload/icon/index.md';

<Icon />

## When to use

Use `wje-file-upload` when the user enters a value, selects options, or performs an action on a form.

## When not to use

Don't just use it as a visual decorative element without interaction. In this case, give priority to the presentation components.

## Accessibility

Always link the component to the description (`label`/`aria-label`), keep keyboard control, and display a clear message on validation errors.

## Recommended practices

- Keep validation rules and error states consistent across the entire form.
- For asynchronous operations, display the load status or disabled status.
- For complex forms, prefer smaller sections and immediate feedback.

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
