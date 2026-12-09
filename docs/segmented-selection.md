# Segmented selection

VField hosts text-style VBtnToggle/VBtn segments. Selected text uses the native active
color, and the resting overlay is transparent. Native ripple and focus cues stay active.

Use `docs/guides/segmented-selection.md` in the installed Core package for composition and
keyboard behavior.

<a id="ordinary-field-label-integration"></a>

## Field alignment

One-line fields match peer VField heights at compact, comfortable and default density. When
a scrollbar would displace the choice row, it sits below the field surface before feedback.
A sole segmented editor keeps its floating label raised. Above and hidden requests use an
associated external label.
