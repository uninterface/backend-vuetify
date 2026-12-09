# Native HTML content defaults

Core’s `docs/guides/native-html.md` defines the shared element set, wrapping and ownership.
The adapter declares `native.content.v1`.

## Setup and ownership

Load the stylesheet from [backend setup](setup.md). The document baseline applies to
ordinary content and teleported surfaces.

Vuetify supplies the document font baseline. Browser-native heading ranks and text semantics
remain. The adapter adds prose rhythm, links, keyboard borders, thematic rules, highlights
and wrapping in `@layer vuetify-core.base`, below native component and utility layers.
Highlight foreground/background use the native on-surface-variant/surface-variant pair.
links use primary and borders use Vuetify border tokens.

## Customization and limits

Use the [native theme inputs](customization.md) and the [supplied font set](typography.md).

## Verification

Use the installed Core guide’s `docs/guides/native-html.md#observable-acceptance` with your
application theme.
