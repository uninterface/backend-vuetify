# Table columns

The Core package’s `docs/guides/table-columns.md` covers column declarations, resize keys,
fitting rules and content measurement. VTable retains native colgroups and cell/header
styles. The adapter uses the shared column resize boundaries. See [collection
presentation](collections.md) for the scroll target, summaries and server rendering.

<a id="selection-allocation"></a>

`docs/api/backend/collections.md#useuitablesizing` in Core describes the selection allocation.

## Creation row

The native body slot hosts the creation row after records and before the tfoot slot.
Surface, borders and controls use Vuetify theme tokens. Core’s
`docs/api/backend/collections.md#table-creation-row-and-useuitableaddrow` describes the
shared creation action and its position relative to supporting footers.
