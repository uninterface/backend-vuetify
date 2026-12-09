# Floating launchers, docking and resizing

Use [application setup](setup.md). The installed Core guide `docs/guides/floating-panels.md`
covers composition, safe-area positioning, docking, and resize behavior.

## Native integration

The adapter uses its Vuetify-themed drawer surface and VBtn.

## Application customization

Use [native theme customization](customization.md) for the surface. The installed Core
floating-panels guide covers changing launcher clearance.

## Limits and verification

Use [native tests](testing.md) to check this adapter. Core’s floating-panels guide covers
viewport bounds and shared acceptance.

## Drawer boundary and depth

The docking frame uses Vuetify’s border color and opacity and the same elevation as the
drawer card. Use the native theme and elevation configuration.
