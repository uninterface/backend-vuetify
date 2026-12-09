<a id="verification"></a>

# Presentation strategies

Use `docs/guides/strategies.md` in the installed Core package for shared values, agreement
and scope.

## Control size

Editors map −2 to compact, −1 to comfortable, and 0 or above to default density. Buttons
and chips map all five levels to x-small through x-large. Native editor density leaves
label and details typography on the native scale.

## Field presentation

Vuetify supports above through VLabel. Beside requests fall back to integrated labels.
Text, select, a sole segmented editor and a sole input frame support native floating.
Multiple sibling frames retain their common external group label. Required annotations
default to suffix. Native details normally replace help with visible errors. Coexisting
help uses external feedback. Tooltip feedback uses VTooltip.

### Checkable-control labels

Vuetify uses the flushed native arrangement. Control-aligned and separated requests resolve
through adapt to flushed.

<a id="compact-standalone-checkbox-rows"></a>

## Layout density

Vuetify density changes peer gaps. A direct standalone checkbox can use native
selection-control height in compact layout. Nested layouts and opaque content keep their
own allocation. See `docs/guides/layout-density.md` in Core for application composition.

<a id="hierarchy"></a>

## Card presentation

See [native card treatment](presentation.md#cards-and-hierarchy) and Core’s
`docs/guides/cards.md` for hierarchy and customization.

## Button width

Full-width actions use native VBtn block presentation.

## Docked drawer motion

See the [native drawer guide](floating-panels.md#drawer-boundary-and-depth) and Core’s
`docs/guides/floating-panels.md`.
