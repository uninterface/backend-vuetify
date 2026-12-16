# Selection, feedback and panels

## Single-select display slots

VSelect uses its selection slot for selected content and native VListItem title slots for
options.

## Multiple selection

VSelect multiple wraps native chips and chip labels within the field. Its built-in Clear
supports keyboard operation. Use the picker to remove one selection. See
`docs/guides/multiple-selection.md` in the installed Core package for composition and
clearing rules.

## Inline feedback and record details

Badges use VChip tonal by default. Filled, soft and outline map to flat, tonal and
outlined. VBadge supplies the indicator styling. Core’s
`docs/guides/feedback-and-details.md` covers badge, notice and record-detail semantics.

## Tabs and collapsibles

Tabs use VTabs/VTab with the native slider and overflow. Collapsibles keep native
VExpansionPanel titles and transitions. See `docs/guides/panels.md` in Core for expansion,
lifetime and focus.

## Collapsible color

An explicit color maps to VExpansionPanelTitle.color in both states and leaves the body
surface unchanged.

<a id="notice-dismissal-and-presentation"></a>

## Notice presentation

VAlert supplies native severity icons and close styling. Default and soft use tonal, filled
uses flat and outline uses outlined. An uncolored custom filled notice uses the neutral
surface-variant treatment. See `docs/guides/feedback-and-details.md#controlled-dismissal`
in Core for dismissal.

### Notice action alignment

Direct text actions retain native text-button geometry and align to the notice content
column.

<a id="toast-and-notification-focus"></a>

## Toast and notification targets

Both targets support `feedback.floating.v2`. The viewport follows the active
managed modal in the application by default. A managed dialog or native
popover opened inside a delivery delays transfer to a newer modal for the
whole target. If the host closes first, the target and its open interaction
return together to the previous modal or page. A covering modal alone does
not pause expiry. Set `presentation: 'local'` at target creation to keep the
original overlay destination. In both modes the creating scope owns the
deliveries and their lifetime.

Toasts use VSnackbar. Rich notifications use VCard with a separate action footer and
appearing fade. Notification inputs stay outside snackbar swipe and passive-announcement
behavior. The theme’s on-surface focus treatment outlines the active surface. Core’s
`docs/guides/toasts-and-notifications.md` covers delivery configuration, focus and timer
policy.

## Scrolling content and focus clearance

Modal header-to-body separation sits inside the scroll body, protecting the first focus
target. See `docs/guides/scrolling-content.md` in Core for scroll ownership.

## Verification and limits

Use [backend testing](testing.md) for native checks. Verify the rendered appearance with
your application’s theme and locale.
