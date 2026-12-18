# Segmented selection

VField hosts text-style VBtnToggle/VBtn segments. Selected text uses the native active
color, and the resting overlay is transparent. Native ripple and focus cues stay active.

Use `docs/guides/segmented-selection.md` in the installed Core package for composition and
keyboard behavior.

## Segment colors

UiSegmentedSelect requires `input.segmented-select.v2`, which includes
per-item colors. This backend also declares `input.segmented-select.v1`
for applications that explicitly require the earlier contract.

Set `color` on individual entry items using the same theme roles as UiButton.
Omitting `color` has the same effect as specifying `primary` in every state,
including hover and validation.

VBtnToggle uses active text color to mark the selected segment. Unselected
labels keep the native resting color because there is no persistent selected
fill. The native hover overlay uses each segment’s role and keeps Vuetify’s opacity. Danger maps to error. VField retains its own validation feedback.

In forced colors, hover and selection can share a text color. An inset
system highlight border identifies the selected button, including a disabled
selection. Keyboard focus adds a separate outer outline inside the button.

<a id="ordinary-field-label-integration"></a>

## Field alignment

One-line fields match peer VField heights at compact, comfortable and default density. When
a scrollbar would displace the choice row, it sits below the field surface before feedback.
A sole segmented editor keeps its floating label raised. Above and hidden requests use an
associated external label.
