# Modal presentation

This adapter requires browser `HTMLDialogElement.showModal()` support. The installed Core
package’s `docs/guides/modals.md` covers width, scrolling, focus and dismissal.
Compare your theme using the [native modal reference](examples/NativeReference.vue).

## Modal surface and action placement

The modal uses VCardItem/VCardTitle for the heading, VCardText for the body and VCardActions
for the footer. Vuetify dialog motion and surface values apply. The text-variant close
button uses the configured `$close` icon alias.

<a id="shared-modal-width"></a>

See `docs/guides/modals.md#responsive-width` in Core for width options.

## Content-owned scrolling

Both VCardText and its inner body can shrink. VCard title and actions retain native
presentation. See `docs/api/components/UiModal.md` in Core for selecting the scroll owner.
