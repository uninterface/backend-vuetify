import '@uninterface/backend/style.css'
import { computed, h, nextTick, ref, toValue } from 'vue'
import {
  createUiEntryControl,
  createUiNavigationControl,
  UiContent,
  UiNavbar,
  UiNavMenu,
  UiRegionLayout,
  type UiNavMenuPresentation,
  type UiThemeMeasurements,
} from '@uninterface/uninterface'
import { createUiApplication } from '@uninterface/uninterface/setup'

export async function mountTravel(
  initialMode: UiNavMenuPresentation = 'horizontal',
  showGeometryControls = false,
) {
  const current = ref('overview')
  const mode = ref<UiNavMenuPresentation>(initialMode)
  const icon = { name: 'info' }
  const entries = createUiEntryControl([
    { key: 'overview', label: 'Overview', icon },
    {
      key: 'destinations',
      kind: 'submenu',
      label: 'Destinations',
      icon,
      children: [
        {
          key: 'allDestinations',
          label: 'All destinations',
          description: 'Browse by region',
        },
        {
          key: 'europe',
          kind: 'submenu',
          label: 'Europe',
          icon,
          children: [{ key: 'france', label: 'France' }],
        },
        { key: 'nearby', label: 'Nearby' },
        {
          key: 'asia',
          kind: 'submenu',
          label: 'Asia',
          icon,
          children: [
            { key: 'japan', label: 'Japan' },
            { key: 'singapore', label: 'Singapore', icon },
            { key: 'thailand', label: 'Thailand' },
          ],
        },
        {
          key: 'americas',
          kind: 'submenu',
          label: 'Americas',
          icon,
          children: [{ key: 'canada', label: 'Canada' }],
        },
      ],
    },
    {
      key: 'experiences',
      kind: 'submenu',
      label: 'Experiences',
      icon,
      children: [{ key: 'outdoors', label: 'Outdoors' }],
    },
    { key: 'travelJournal', label: 'Travel journal' },
    { key: 'saved', label: 'Saved trips', disabled: true },
    {
      kind: 'group',
      key: 'resources',
      label: 'Resources',
      entries: [
        { key: 'essentials', label: 'Essentials', icon },
        { key: 'guide', label: 'Travel guide', href: '#guide' },
        { key: 'map', label: 'Map', href: '#map', disabled: true },
      ],
    },
  ])
  const navigation = createUiNavigationControl(entries, {
    driver: {
      current,
      navigate(key) {
        const unchanged = current.value === key
        current.value = key
        return { status: unchanged ? 'unchanged' : 'completed' }
      },
    },
  })
  const sidebar = computed(() => mode.value !== 'horizontal')
  const errors: string[] = []
  const warnings: string[] = []
  const measurements = ref<Partial<UiThemeMeasurements>>({})
  const app = createUiApplication(
    {
      render: () =>
        h(
          'div',
          { 'data-testid': 'navigation-preview', style: 'height:32rem' },
          [
            ...(showGeometryControls
              ? [
                  ...(
                    ['vertical-tree', 'vertical-popup', 'icon-popup'] as const
                  ).map((presentation) =>
                    h(
                      'button',
                      {
                        type: 'button',
                        onClick: () => (mode.value = presentation),
                      },
                      presentation,
                    ),
                  ),
                  ...(['40px', '5rem'] as const).map((width) =>
                    h(
                      'button',
                      {
                        type: 'button',
                        onClick: () => {
                          measurements.value = {
                            'navigation-rail-inline-size': width,
                          }
                        },
                      },
                      `Rail width ${width}`,
                    ),
                  ),
                ]
              : []),
            h(
              UiRegionLayout,
              {
                direction: sidebar.value ? 'horizontal' : 'vertical',
                navigationRegion: 'start',
                height: 'full',
              },
              {
                start: () => {
                  const menu = () =>
                    h(UiNavMenu, {
                      binding: navigation.bindings.navMenu,
                      presentation: mode.value,
                      'aria-label': 'Travel navigation',
                    })
                  return sidebar.value
                    ? h(
                        UiContent,
                        {
                          height: 'full',
                          scroll: 'both',
                          inset: 'none',
                          'aria-label': 'Travel navigation region',
                        },
                        menu,
                      )
                    : h(UiNavbar, { 'aria-label': 'Travel navbar' }, menu)
                },
                main: () =>
                  h(
                    UiContent,
                    {
                      height: 'full',
                      scroll: 'vertical',
                      'aria-label': 'Destination content',
                      'data-testid': 'navigation-content',
                    },
                    () =>
                      h(
                        'h3',
                        toValue(entries.describe(current.value)?.label) ??
                          current.value,
                      ),
                  ),
              },
            ),
          ],
        ),
    },
    { measurements },
  )
  app.config.errorHandler = (error) => errors.push(String(error))
  app.config.warnHandler = (message) => warnings.push(message)
  const host = document.body.appendChild(document.createElement('div'))
  await app.ui.ready
  app.mount(host)
  async function tick() {
    await nextTick()
    await new Promise((resolve) => setTimeout(resolve, 80))
    await nextTick()
  }
  await tick()
  return {
    host,
    errors,
    warnings,
    tick,
    async setPresentation(presentation: UiNavMenuPresentation) {
      mode.value = presentation
      await tick()
    },
    dispose() {
      app.unmount()
      navigation.dispose()
      entries.dispose()
      host.remove()
    },
  }
}
