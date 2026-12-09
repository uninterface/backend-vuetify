<a id="component-presentation"></a>

# Native editor and file presentation

The installed Core package’s `docs/guides/temporal-inputs.md` and `docs/guides/files.md`
cover shared editing and upload behavior.

## Temporal editors

Calendar and time pickers use VDatePicker and VTimePicker. Bounded dates use native range
selection. One-sided ranges use scalar pickers. Time and datetime ranges use scalar pickers
because Vuetify lacks those range modes. Native time selection reaches seconds, with the
lossless text path covering milliseconds.

## Suggestions and native controls

Suggestions use VMenu and a direct VSheet containing native list items. Open
multiple-selection and temporal popups handle Escape before the enclosing overlay can
close.

## Concise upload states

File Clear uses the native VFileInput clear slot with a keyboard-operable icon button.
Upload uses VInput/VField and the native filled surface, with VProgressLinear and VBtn. The
integrated field frame includes the label area in its drop target.

## Image-only preview

VImg uses native loading and contain handling. Stretch applies object-fit: fill. The
adapter supplies a contained broken-image glyph.

<a id="upload-minimum-size-audit"></a>

## Upload size checks

The upload region needs at least 16rem inline and 8rem block. Compact / regular / large use
8rem / 10rem / 16rem block sizes. Use Core’s files guide for placement and acceptance.

## Transfer failure and retry presentation

Transfer failures use `--v-theme-error` and native themed actions.

## Read-only preview field

UiPreviewRegion uses readonly VInput/VField, with the integrated label raised above the
bounded preview and the native filled surface.

## Filled upload field

The default filled boundary covers all upload states. An outlined label can paint across
the upper border while inner content remains bounded. Size requests targeting
`upload-region` resolve to compact at −2, comfortable at −1, and default at 0 and above.

## Native focus ownership

The native VField label can pass pointer events through to the frame. The frame directs
label-area activation to the applicable editor or action. File Clear uses an inset focus
outline so the native clear slot does not clip it.
