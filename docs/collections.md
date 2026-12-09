# Collection presentation

This page describes native presentation and integration limits. For supported list and table
capabilities, see the [manifest](../capabilities.json). Column geometry and creation-row
placement are in [table columns](table-columns.md).

<a id="business-summaries-and-action-variants"></a>

## Shared collection presentation

Use `docs/guides/collection-views.md` in the installed Core package for shared behavior,
and `docs/api/backend/collections.md` for the view contract.

## Pagination

The adapter uses VPagination with first/last enabled, standalone VSelect and VTextField.
Comfortable field density matches ordinary pagination button height. Without numbered pages,
native icon controls reflect source availability.

<a id="space-aware-footer-allocation"></a>

## Collection footer

The native footer puts size before info. Navigation aligns at end in a shared row and gets
its own row if necessary. VPagination ordinarily shows up to five pages, with a narrower
allocated window when needed.

## Compact jumper and validation feedback

The arrowless VTooltip anchors to a comfortable-density VTextField with an external inline
label. The input’s font sets the width of the visible digits.

See `docs/api/components/UiPaginatorJumper.md` in Core for the shared feedback strategy.

## Height and scrolling

The named collection host owns scrolling. VDataTableServer uses VTable’s fixed-header mode
in full height, with the nested native overflow wrapper open to its host.

## Empty presentation

VEmptyState supplies the native text, media and action layout.

<a id="read-failure-placement"></a>

## Continuation status

VDataTableServer’s body slot hosts continuation before the creation row and fixed footer.
Pending and complete messages use the medium-emphasis surface foreground. See
`docs/guides/collection-views.md#infinite-continuation-content` in Core for slots and retry.

<a id="table-sort-priority"></a>

## Header sorting

VDataTableServer retains native sortable headers, keyboard interaction, direction icons and
priority badges. The adapter supplies controlled sort state on the accepted rows.

## Header filtering

VBtn uses a compact text/icon trigger, with primary active styling. Filtering remains
source-driven. See `docs/guides/column-filtering.md` in Core for setup, applied state and
query ownership.

<a id="collection-header"></a>
<a id="shared-filter-editors"></a>
<a id="built-in-filter-presentations"></a>
<a id="reusable-query-panels"></a>
<a id="sort-priority-header-layout-and-badge-editors"></a>

## Collection header and query controls

The Core package’s `docs/guides/collection-header.md` and
`docs/guides/collection-panels.md` cover responsive headers and query controls.

<a id="table-header-allocation"></a>

## Header keyboard order

Header controls share an inline row. Native icons and resize targets retain their allocation
while captions can wrap.

<a id="direct-sort-badge-reordering"></a>

## Criterion badges

Criterion chips use a separate remove control. Dragging shows an insertion marker between
targets. See Core’s
`docs/api/backend/collection-presentation.md#useuicollectionbadgereorder` for the reorder
contract.

## Card-grid width preferences

Cards use a 20rem preferred minimum and a 25rem maximum by default. To change those defaults
with application CSS, set `--ui-collection-card-default-min` and
`--ui-collection-card-default-max` on `.vuetify-collection-cards` after the backend
stylesheet. Keep the bounds positive and ordered. See
`docs/guides/collection-views.md#card-grid-width-preferences` in Core for per-collection
options and single-column stretching.

## Summary layout and bounded scrolling

VDataTableServer uses its native fixed footer and header for full-height summaries. Footer
cells retain the toolkit’s own styling and stay aligned with the data.

## Server rendering and hydration

The basic table renders supplied headers, rows, draft editor content, declared summaries and
the accessible name, including an empty result. Matching client state hydrates those nodes.
The tested sort update preserves the draft.

Verify creation, continuation and responsive combinations separately.

<a id="editable-collection-focus"></a>

See Core’s `docs/guides/collection-editors.md` for editable collection focus.
