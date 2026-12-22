---
title: 'FileUpload'
---

import Props from '@ionic-internal/component-api/v1/file-upload/props.md';
import Events from '@ionic-internal/component-api/v1/file-upload/events.md';
import Methods from '@ionic-internal/component-api/v1/file-upload/methods.md';
import Parts from '@ionic-internal/component-api/v1/file-upload/parts.md';
import CustomProps from '@ionic-internal/component-api/v1/file-upload/custom-props.md';
import Slots from '@ionic-internal/component-api/v1/file-upload/slots.md';

<head>
  <title>FileUpload | File Upload for Web Apps</title>
  <meta
    name="description"
    content="Choose attachments, limit their size and number, and remove a file before uploading it with wje-file-upload."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

`wje-file-upload` lets users choose files from their device or drop them onto the page. For form attachments, you can defer the upload until the user has reviewed the selection.

## Basic usage

The `accepted-types="image/*"` attribute allows images. Uploads start automatically after selection. Set `upload-url` to your server endpoint. The default path is `/upload`.

import Basic from '@site/static/usage/v1/file-upload/basic/index.md';

<Basic />

The `button` slot replaces the content of the existing picker button. Use text or an icon. For an icon alone, set the accessible name with `label`. Without the slot, the button displays `label` or the translated default. Style keyboard focus with `::part(upload-button-native):focus-visible`.

## Remove a file before uploading

After one selection, the example sets `upload.disabled = true`. The `disabled` attribute blocks the picker, drops and additions through `addFilesToQueue()`. Queued files remain available. With `auto-process-files="false"`, you can send them using `uploadFiles()`. This example sends no data.

The example provides the **Remove** button. It calls `removeFile(file)` with the original `File` from `event.detail[0]` of `wje-file-upload:files-added`. If the file is still queued, the method returns `true`, frees a slot under `max-files` and emits `wje-file-upload:file-removed`. The example then sets `upload.disabled = false` so you can select the same file again. For active or completed uploads, the method returns `false`.

import Queue from '@site/static/usage/v1/file-upload/queue/index.md';

<Queue />

## Validation errors

The component checks `max-files` on selection, counting queued, active and uploaded files. Type and size checks run when the upload starts. In manual mode, you can call `assertFilesValid(file)` earlier and catch any validation error.

Messages use the `wj.file.upload.error.invalid.type`, `wj.file.upload.error.file.too.large`, `wj.file.upload.error.max.files`, and `wj.file.upload.error.generic` localization keys.
The error block is exposed through the `error-message` CSS shadow part, so it can be styled with the rest of the form without changing upload logic.

## With an icon

A `wje-icon` in the default slot illustrates the instructions above the file picker button. The `accepted-types="mp4"` attribute limits uploads to MP4 videos.

import Icon from '@site/static/usage/v1/file-upload/icon/index.md';

<Icon />

## Attributes and properties

<Props />

## Events

All `wje-file-upload:*` events bubble across shadow boundaries (`bubbles: true`, `composed: true`). The added event carries a list of files in `detail`, while the removal event carries a single `File`.

<Events />

## Methods

<Methods />

## CSS shadow parts

<Parts />

## CSS custom variables

<CustomProps />

## Slots

<Slots />
