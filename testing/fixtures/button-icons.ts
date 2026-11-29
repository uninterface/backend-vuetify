import '@uninterface/backend/style.css'
import {
  UiButton,
  UiIcon,
  UiStrategy,
  uiControlSize,
} from '@uninterface/uninterface'
import { createUiApplication } from '@uninterface/uninterface/setup'
import { VBtn } from 'vuetify/components/VBtn'
import { h } from 'vue'

const sizes = [
  [-2, 'x-small'],
  [-1, 'small'],
  [0, 'default'],
  [1, 'large'],
  [2, 'x-large'],
] as const

const app = createUiApplication({
  render: () =>
    h('main', [
      ...sizes.map(([step, size]) =>
        h('div', { 'data-testid': `size-${step}` }, [
          h(VBtn, {
            size,
            variant: 'text',
            icon: ['M1 1h22v22H1z'],
            'aria-label': 'Native icon action',
          }),
          h(UiStrategy, { use: uiControlSize(step) }, () =>
            h(
              UiButton,
              { variant: 'icon' },
              {
                default: () => 'Icon action',
                icon: () => h(UiIcon, { name: 'save' }),
              },
            ),
          ),
        ]),
      ),
      h(
        UiButton,
        {},
        {
          default: () => 'Labeled action',
          icon: () => h(UiIcon, { name: 'save' }),
        },
      ),
      ...['20px', '1.25em', '1.25rem'].map((size) =>
        h(
          UiButton,
          { variant: 'icon' },
          {
            default: () => `Icon action sized ${size}`,
            icon: () => h(UiIcon, { name: 'save', size }),
          },
        ),
      ),
    ]),
})

const host = document.body.appendChild(document.createElement('div'))
void app.ui.ready.then(() => app.mount(host))
