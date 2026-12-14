# Navigation menus in Vuetify

Horizontal navigation uses VBtn. Vertical navigation uses VList/VListItem, native
VListGroup branches and VMenu flyouts. Tree, labeled flyout and icon rail roots
share compact density. Persistent trees use native nested indentation, with the child
icon column aligned with the parent label column.

In `vertical-tree`, each destination sits inside a list item. Key-only
destinations are buttons and enabled destinations with an `href` are links.
Arrow keys move focus between available rows. Enter activates the focused
destination, and Space also activates buttons. The confirmed destination
has `aria-current="page"`.

For navigation modes, the `end` slot and current-location behavior, see
`docs/guides/navigation-menus.md` in the installed Core package.

## Native width and rail

Horizontal menus fill the offer. Vertical modes size to content. The labelled vertical root
omits outer VList inline padding. Native prepend spacing and application theme overrides
still apply.

The icon rail defaults to `4rem` wide with `1.5rem` icons. The
`navigation-rail-inline-size` theme measurement sets the rail width and
aligns the labeled root icon column to the rail's center. Choose a width
that fits the icon artwork and the row's hit area. For Core versions that
expose the `measurements` option, see **Theme measurements** in the
corresponding Core guide index for application overrides.

## Vertical navbar

The side navbar stacks its groups on a native VSheet.
