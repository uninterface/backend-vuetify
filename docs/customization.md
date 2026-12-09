# Customize the Vuetify backend

[Documentation index](README.md) · [Application setup](setup.md)

This adapter uses Vuetify 4.2.5. Vuetify has extensive theme and defaults APIs,
but the adapter does not currently expose their configuration through a factory.
Distinguish native possibilities from the simple path available here.

## One application stylesheet for typography

Create `src/ui.theme.css`:

```css
@import '@uninterface/backend/style.css';

:root {
  --uninterface-font-family: system-ui, sans-serif;
}
```

Replace the direct backend stylesheet import in `src/main.ts` with
`import './ui.theme.css'`. Keep application initialization unchanged. Import
core's stylesheet separately if using core styling utilities. The font override
is translated into native Vuetify font tokens; custom font families require
explicitly supplied font assets. Check document content and popup typography.

## Native possibilities and current limits

Vuetify's `createVuetify` supports named themes, light/dark palettes, foreground
colors, theme variables, component defaults and blueprints. Native component
props/defaults can control density, size and rounding; Sass supports additional
typography and spacing configuration.

The adapter already creates the native plugin with its required icon and locale
integration. It does not accept application theme/defaults options. Do not install
a second Vuetify plugin or copy the integration implementation as an ordinary
theme customization recipe. Full native palette/defaults configuration needs an
adapter configuration entry point before it has a supported simple workflow.

Setting raw `--v-theme-*` variables on `:root` is not equivalent to registering a
Vuetify theme: native theme classes can redeclare those variables on surfaces,
and foreground colors and related values must remain coordinated. There is no
supported complete-palette CSS recipe in this guide.

The adapter explicitly supplies some native props to fulfill Uninterface rules,
including explicit button presentation. Native defaults must not replace
those explicit meanings or re-enable native form validation.

Layout separation uses native `ga-4`; some adapter parts have their own fixed
spacing. Native density is not an application-wide spacing scale. The stylesheet
imports compiled `vuetify/styles`; configuring Sass cannot change that already
compiled CSS, and a separate custom-build replacement path is not exported.

The integration synchronizes shared color-mode state with Vuetify’s native theme
service and document classes. Independently scoped theme ownership is unsupported. Private adapter selectors are not stable customization hooks.

References: [Vuetify themes](https://vuetifyjs.com/en/features/theme/),
[global configuration](https://vuetifyjs.com/en/features/global-configuration/)
and [Sass variables](https://vuetifyjs.com/en/features/sass-variables/).
Consult the installed 4.2.5 APIs when online examples target another version.

## Verify a customized presentation

Use `docs/guides/testing.md` in Core for shared acceptance and [native testing](testing.md) for local commands.

Use the adapter settings documented above at application setup.

## Portable card hierarchy customization

For a portable card profile, use
`docs/guides/cards.md#customize-hierarchy-once-reuse-it-across-backends` in Core. [Native
card treatment](presentation.md#cards-and-hierarchy)

## Default font delivery

See [typography and fonts](typography.md) for the native stack, optional web
fonts, and licenses. Use `docs/guides/typography.md` in Core for font overrides.

## Shared input frame coverage

The adapter’s [native input-frame treatment](presentation.md#shared-input-frames) uses the
theme inputs above. Core’s `docs/guides/input-frames.md` covers composition.

Vuetify VField supplies the native frame. A density-context host surrounds its arbitrary
content slot; each part is an unframed text input. Field feedback stays with UiField,
without a VInput validation owner. Density follows the existing control-size mapping; it
does not enlarge typography at positive sizes.

## Drawers and popovers

See [native drawer integration](floating-panels.md#native-integration) and Core’s
`docs/guides/drawers-and-popovers.md` for the shared surface behavior.
