# Vuetify presentation and native integration

[Application setup](setup.md) · [Customization](customization.md) · [Documentation
index](README.md)

<a id="shared-appearance-and-text-editing"></a>

## Document baseline

The Vuetify stylesheet sets document typography and reset defaults. The application surface
and teleported controls inherit that baseline.

See [native HTML](native-html.md), [font delivery](typography.md), and [color
mode](setup.md#color-mode) for document-wide effects.

### Native text presentation

The rem scale tracks Vuetify’s body and heading sizes. Muted text blends the theme’s
on-surface and surface colors.

<a id="content-wrapping-in-narrow-regions"></a>

### Content insets

Component density and content spacing are independent. See [customization](customization.md)
for supported overrides. See the Core package’s
`docs/guides/layout-framing.md#horizontal-text-wrapping` for wrapping behavior.

<a id="presentation-and-responsibilities"></a>

## Fields and controls

VTextField, VTextarea, VCheckbox, and VSelect supply native editing surfaces and details.
Errors replace help by default. An on switch uses the primary track and thumb treatment, and
thumb travel follows logical direction.

Standalone text inputs and textareas follow the surrounding direction,
including a local `dir` override. When a single-line `UiTextInput` shares a
`UiInputFrame`, the frame applies that direction to the editor, floating
label and validation message together. Changing the surrounding direction
while editing preserves the draft, selection and focus.

See [strategy support](strategies.md#field-presentation) for selectable field and label
treatments, and [native editors and files](reviewed-components.md) for temporal and file
input behavior.

<a id="button-presentation-preferences"></a>
<a id="neutral-buttons"></a>
<a id="button-announcement-containment"></a>

### Buttons

`UiButtonGroup` uses VBtnGroup with divided edges. Supply a localized `aria-label` for the group. Its buttons keep independent focus, loading and activation. Both orientations support mixed actions and toggles. The group owns button widths and scrolls locally if its contents exceed the available width.

`UiToggleButton` uses VBtn with `active` and `activeColor`. Text and tonal treatments distinguish resting and pressed states. Independent toggles do not create a VBtnToggle selection group. Read-only indicators keep their state visible and skip Tab navigation.

Filled, outline, soft, and text map to native flat, outlined, tonal, and text. Neutral uses
an outlined button with a neutral resting surface. Explicitly sized icons can grow the
button and keep their space under the loader. Danger maps to native error.

<a id="input-styled-controls"></a>
<a id="segmented-selection-as-a-native-field"></a>

### Shared input frames

Frames use the native VField surface. See [segmented
selection](segmented-selection.md#field-alignment) for peer field heights, raised labels,
and local overflow.

[Native theme setup](customization.md)

## Cards and hierarchy

Cards use VSheet elevation and native theme colors. Footer regions use VDivider. A double
outer border uses a solid internal divider.

See `docs/guides/cards.md` in Core for the portable card profile.

<a id="layout-separators"></a>
<a id="region-framing"></a>
<a id="compound-control-baseline-alignment"></a>
<a id="avatars"></a>

## Layout and navigation

Region borders follow Vuetify’s theme. Raised edges use native elevation and CSS size
container queries.

See `docs/guides/layout-framing.md` and `docs/guides/field-alignment.md` in the Core package
for region behavior and baseline alignment.

<a id="integration-decisions"></a>
<a id="vertical-navbar-adaptation"></a>
<a id="context-menus-during-window-resizing"></a>
<a id="command-menu-columns-and-trailing-content"></a>

### Navigation

Command menus use VList and VListItem. Checkmarks and entry icons occupy separate columns
when present. Each submenu chooses its own columns and icon spacing.
[Navigation](navigation.md) covers the separate navigation family and side navbars.

<a id="context-menu-host-focus"></a>
<a id="reusable-focus-presentation"></a>

### Focus

For a theme outline on custom targets and context-menu hosts, see
`docs/api/functions/useUiFocusPresentation.md` in the Core package. See [tabs and
collapsibles](selection-feedback-panels.md#tabs-and-collapsibles) for focus in revealed
content.

<a id="direct-table-actions"></a>
<a id="infinite-table-continuation"></a>
<a id="infinite-continuation-content"></a>
<a id="progress-bars"></a>
<a id="inline-trees"></a>

## Other component defaults

Direct row buttons use native middle alignment. Composite selects expose a combobox and
floating listbox. A first Escape closes the open picker and returns focus to its trigger.
[Selection and panels](selection-feedback-panels.md) covers picker behavior. Inline trees
use VTreeview with native row and checkbox styling. Supply filtered entries
through the shared tree control.

[Native continuation](collections.md#continuation-status) · [Progress](progress.md)

## Verification and limits

Use the [testing guide](testing.md) to verify the adapter with your application’s layout and
theme. The [capability manifest](../capabilities.json) lists declared support. See [contract
adaptations](contract-adaptations.md) for additional native differences.

### Known interface-language label contrast limitation

The mobile editor audit measured Vuetify 4.2.5’s light filled select label
at **3.97:1** (`#7a7a7a` on `#f6f6f6`), below WCAG AA’s 4.5:1 threshold
for normal text. To increase enabled light-theme field label emphasis,
add this rule after the backend stylesheet.

```css
.v-theme--light .v-field:not(.v-field--disabled) .v-label.v-field-label {
  --v-medium-emphasis-opacity: 0.75;
}
```

Verify contrast across field variants, backgrounds, and interaction states.
[Vuetify theme configuration](https://vuetifyjs.com/en/features/theme/)
