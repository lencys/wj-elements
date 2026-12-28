---
title: 'Sliding Container'
---

import Props from '@ionic-internal/component-api/v1-sk/sliding-container/props.md';
import Events from '@ionic-internal/component-api/v1-sk/sliding-container/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/sliding-container/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/sliding-container/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/sliding-container/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/sliding-container/slots.md';

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

`wje-sliding-container` displays a contextual panel from the left, right, or bottom edge of its selected layout scope. The `direction="left|right|bottom"` attribute selects the edge; bottom drawers are not limited to mobile viewports.

| `direction` | Behavior |
| --- | --- |
| `left` | Horizontal drawer anchored to the left edge. |
| `right` | Horizontal drawer anchored to the right edge. This is the default. |
| `bottom` | Bottom drawer with vertical motion and an optional resize handle. It always uses overlay geometry. |

## Expanded panel

An open side panel can display a second area with arbitrary content, such as a PDF preview. The application supplies its content through the named `expanded` slot; the component neither creates nor clears that content.

- `expanded-width` sets the width of the expanded area `E`, not the total width. It accepts valid CSS sizes, including `calc()` and `%`; percentages resolve against the base panel width `B`.
- `expanded-direction` sets the physical side where the expanded area is rendered next to the base panel (`left` or `right`). When omitted, it defaults to the side opposite `direction`.
- `expanded-trigger` names a `document` event that toggles the expanded area, just as `trigger` toggles the base panel.

With `variant="in-place"`, the reserved layout space depends on the relationship between both directions:

| `variant` | Direction relationship | Space reserved in layout | Layer over page content |
| --- | --- | --- | --- |
| `in-place` | `expanded-direction` equals `direction` | base panel `B` | expanded area `E` |
| `in-place` | `expanded-direction` is opposite to `direction` | expanded area `E` | base panel `B` |
| `over` | any combination | none | both panels `B + E` |

For example, with `B = 444px`, `E = 700px`, `direction="left"`, and `expanded-direction="right"`, expanding shifts the page content by an additional `256px`. The mirrored `direction="right"` and `expanded-direction="left"` combination behaves the same way from the opposite side. `E` may also be smaller than `B`; in that case, the reserved space shrinks. The expanded area has the same height as the base panel and its wrapper uses `overflow: hidden`, so slotted content controls any scrolling.

```html
<wje-button dialog="contract-detail">Open contract</wje-button>

<wje-sliding-container
  id="contract-detail"
  trigger="contract-detail"
  expanded-trigger="contract-preview"
  direction="left"
  variant="in-place"
  max-width="444px"
  expanded-width="700px"
  expanded-direction="right"
>
  <section>
    <h3>Employment contract</h3>
    <wje-button dialog="contract-preview">Preview</wje-button>
  </section>

  <div id="contract-preview-host" slot="expanded">
    <iframe title="Contract preview" src="/preview/contract.pdf"></iframe>
  </div>
</wje-sliding-container>
```

Check availability with `canExpand()` before opening the preview. It returns `false` when the base panel is closed, the slot has no content, the width is invalid or non-positive, or the requested side would not fit in the current viewport. The component does not automatically flip direction or clamp the width. If an already expanded group stops fitting after a viewport change, the expanded area collapses automatically. Expansion is always disabled with `direction="bottom"`.

| API | Result |
| --- | --- |
| `canExpand(): boolean` | Reports whether the expanded area can currently be displayed. |
| `expand(): Promise<boolean>` | Opens it and returns `true`; unavailable or interrupted expansion returns `false`. |
| `collapse(): Promise<boolean>` | Collapses only the expanded area and keeps the base panel open. |
| `toggleExpanded(): Promise<boolean>` | Toggles the expanded area. |
| `resetExpanded(): void` | Restores the base state immediately, without animation. |
| `isExpanded: boolean` | Read-only state of the expanded area. During an animated collapse, it changes to `false` when the animation finishes. |

When narrowing the viewport automatically collapses the preview, the base panel stays open. Listen for `wje-sliding-container:afterCollapse` to respond when the animation finishes. Once the viewport is wide enough again, you can reopen the preview with `expand()`.

After collapse, the slotted DOM stays connected, while its wrapper is hidden, `inert`, and `aria-hidden`. Closing the whole container resets expansion, so the next open shows only the base panel. When loading another record, the application should call `resetExpanded()` and clear or replace the slot host content itself:

```js
const panel = document.querySelector('#contract-detail');
const previewHost = document.querySelector('#contract-preview-host');

function loadContractPreview(previewElement) {
  panel.resetExpanded();
  previewHost.replaceChildren(previewElement);
}
```

The component dispatches `wje-sliding-container:beforeExpand` and `wje-sliding-container:expand` while opening, and `wje-sliding-container:beforeCollapse` and `wje-sliding-container:afterCollapse` while collapsing. Style the expanded wrapper through `part="expanded"`; customize its background with `--wje-sliding-container-expanded-background`.

## Backdrop

The boolean `backdrop` attribute enables a full-viewport backdrop while the panel is open. The same body-level portaled layer is used for every direction, so stacking and animation remain consistent. The backdrop does not lock document scrolling.

`backdrop` by itself blocks interaction with the covered content. Add `backdrop-dismiss` when clicking the backdrop should also close the panel. For new usage, `backdrop-dismiss` without `backdrop` does not create a layer.

There is one backwards-compatibility exception: an active legacy `mobile-presentation="bottom-sheet"` configuration with `backdrop-dismiss` still creates a backdrop without an explicit `backdrop`, matching earlier releases. When touching existing code, add `backdrop` explicitly so the intent is clear and the same configuration also works with direct `direction="bottom"` usage.

```html
<wje-sliding-container
  backdrop
  backdrop-dismiss
  style="
    --wje-sliding-container-backdrop-background: rgba(15, 23, 42, .55);
    --wje-sliding-container-backdrop-opacity: .9;
    --wje-sliding-container-backdrop-filter: blur(2px);
  "
>
  <div>Detail</div>
</wje-sliding-container>
```

| CSS token | Purpose |
| --- | --- |
| `--wje-sliding-container-backdrop-background` | Backdrop color or any valid CSS background. |
| `--wje-sliding-container-backdrop-opacity` | Final open backdrop opacity; defaults to `1`. |
| `--wje-sliding-container-backdrop-filter` | Filter for content below the backdrop, such as `blur(2px)`; defaults to `none`. |
| `--wje-sliding-container-backdrop-z-index` | Global portaled backdrop `z-index`; defaults to one layer below the host. |

Backdrop opening and closing use the same `animation-duration` and `animation-easing` as the panel. The older `--wje-sliding-container-portal-backdrop-z-index` token remains supported as a fallback.

## Bottom drawer

Enable bottom presentation directly with `direction="bottom"`. It works on desktop and mobile and does not support the expanded slot. For user-resizable height, add `sheet-resizable` and set `sheet-height`, `sheet-min-height`, and `sheet-max-height`.

A direct `direction="bottom"` drawer is scoped to its parent container by default, matching the side directions. Set `scope="viewport"` to explicitly stretch it across the viewport; `scope="container"` or `scope="parent"` keeps it local. An enabled backdrop remains page-wide.

The older `sheet-scope` and `sheet-boundary` attributes remain supported. With `scope="container"` or `sheet-scope="container"`, `sheet-boundary` can point to the closest composed ancestor selector that should bound the panel.

```html
<wje-button dialog="reservation-panel">Open panel</wje-button>

<wje-sliding-container
  trigger="reservation-panel"
  direction="bottom"
  scope="container"
  max-height="85vh"
  sheet-resizable
  sheet-height="55vh"
  sheet-min-height="35vh"
  sheet-max-height="92vh"
  backdrop
  backdrop-dismiss
  has-opacity
>
  <div class="panel-content">
    <h3>Reservation details</h3>
    <p>The drawer opens from the bottom edge of its container.</p>
  </div>
</wje-sliding-container>
```

The panel uses the `sliding-container` part; the resize handle uses `sheet-handle-area` and `sheet-handle`.

### Legacy responsive API compatibility

Existing `mobile-presentation="bottom-sheet"` and `mobile-break-point` usage remains supported. Below the breakpoint it resolves internally to an effective `bottom` direction; above it, the configured `left` or `right` direction is preserved. Without an explicit `scope` or `sheet-scope`, the legacy adapter keeps its original viewport scope, and pairing it with `backdrop-dismiss` preserves the original implicit backdrop.

The public `isBottomSheet()` method remains available for existing application lifecycle hooks. It returns `true` for an active legacy mobile presentation and for direct `direction="bottom"`. For new code, prefer `direction="bottom"` whenever the drawer should stay at the bottom regardless of viewport size.

## When to use

Use `wje-sliding-container` when you need a contextual panel, filter, record detail, or workspace that slides from a viewport edge.

## When not to use

Do not use it to solve business logic or for stateful orchestration of components.

## Accessibility

Name the panel with `label` or `aria-label`, preserve the logical order of focusable elements, and for modal usage verify that the user can close the panel from the keyboard and a visible control.

## Recommended practices

- Select the direction and variant first, then fine-tune size and animation.
- Prefer consistent spacing tokens over ad-hoc margin/padding values.
- With `direction="bottom"`, test background scrolling, backdrop dismiss, and height changes on desktop and a real mobile viewport.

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
