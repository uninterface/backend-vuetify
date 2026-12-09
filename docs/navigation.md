# Navigation menus in Vuetify

Horizontal navigation uses VBtn. Vertical navigation uses VList/VListItem, native
VListGroup branches and VMenu flyouts. Persistent trees use compact density and native
nested indentation. The child icon column aligns with the parent label column.

For navigation modes, the `end` slot and current-location behavior, see
`docs/guides/navigation-menus.md` in the installed Core package.

## Native width and rail

Horizontal menus fill the offer. Vertical modes size to content. The labelled vertical root
omits outer VList inline padding. Native prepend spacing and application theme overrides
still apply.

The icon rail defaults to `4rem` wide with `1.5rem` icons. For Core versions
that expose the `measurements` option, see **Theme measurements** in the
corresponding Core guide index for application overrides.

## Vertical navbar

The side navbar stacks its groups on a native VSheet.
