# Set up the Vuetify backend

Follow these adapter steps alongside Core’s shared application setup.

## Requirements

This adapter supplies Vuetify 4.2.5 as a dependency. Use a Vue/Vite project with `@vitejs/plugin-vue`.

## Select the backend

Install the adapter under the name `@uninterface/backend`.

```sh
npm install @uninterface/uninterface@^0.1.0 @uninterface/backend@npm:@uninterface/backend-vuetify@4.2.0
```

For other releases, select a Core version within the adapter’s peer range.
See [package build](package-build.md) for a source checkout.

For the common Vue steps, use [Core 0.1.0 Getting Started](https://github.com/uninterface/uninterface/blob/v0.1.0/docs/getting-started.md).
After installing, use the version shipped at
`node_modules/@uninterface/uninterface/docs/getting-started.md`.

## Configure Vite

Use the Vue plugin and set `resolve.dedupe` to `['vue', '@uninterface/uninterface']` in the Vite configuration. Vuetify has no backend build hook.

## Initialize the application

Continue at **Initialize the application** in the installed Core guide.
Use the typography imports below for this adapter.
The stylesheet includes Vuetify’s full CSS and global document effects. The adapter uses bundled SVG icons.

Core installs the adapter’s Vuetify plugin, including theme, locale, display and SVG services. Use that integration with Uninterface views. Mount those views directly with the shared Core entry. The adapter provides the theme surface without a `VApp` wrapper.

<a id="typography-fonts-first-backend-styles-second"></a>

## Typography

Import this adapter’s native font stack before its backend stylesheet:

```ts
import '@uninterface/backend/font.css'
import '@uninterface/backend/style.css'
```

For CDN or local delivery, use an [optional web font entry](typography.md#default-font-set)
in place of `font.css`. See the [native font stack](typography.md#native-font-stack)
for the family order and application override.

## Check the assembled application

Run the example under **Use semantic components** in the installed Core getting-started
guide.

## Scope and verification

Use the [capability manifest](../capabilities.json) to check application
requirements. See [backend presentation](presentation.md) for limits and
[testing](testing.md) for backend test setup.

## Localization and icons

The adapter lazily loads Vuetify’s Arabic pack. Some native strings may remain untranslated. Use the Core `backend` setup option to extend the integration for additional native locale resources.

### Common icon assets

The adapter bundles Material Design Icons. See the [icon license](icon-licenses/Apache-2.0.txt), [notice](icon-licenses/NOTICE.txt), and [asset sources](icon-licenses/SOURCES.md). Use Core’s
`docs/guides/localization-and-icons.md` for application messages and icon
overrides.

## Color mode

The document selector is the native `v-theme--light` or `v-theme--dark` class. Use the
`colorMode` option in Core’s `docs/guides/color-mode.md` to manage it. For
SSR, emit the selector for the resolved initial mode before hydration.

## Server rendering and identity

Core enables Vuetify SSR mode for its SSR application. Server fields use external labels and feedback, then adopt native integrated presentation after mount. The verified baseline covers text and multiline fields, checkbox, form actions, icons, locale and appearance. Open overlays and general selection remain outside that baseline.

## Customize presentation

See [customization](customization.md) for supported overrides and their
limits, [strategy support](strategies.md) for supported presentation
preferences, and [native HTML](native-html.md) for the document baseline.
