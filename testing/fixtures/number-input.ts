import '@uninterface/backend/style.css'
import {
  createUiFieldControl,
  createUiNumberCodec,
  UiField,
  UiInputFrame,
  UiNumberInput,
  UiStrategy,
  UiTextInput,
  uiControlSize,
  uiFieldHelp,
} from '@uninterface/uninterface'
import { createUiApplication } from '@uninterface/uninterface/setup'
import { h } from 'vue'
import { VNumberInput } from 'vuetify/components/VNumberInput'

const field = createUiFieldControl(
  2,
  createUiNumberCodec({ locale: 'en-US', min: 1, max: 3 }),
)
const notes = createUiFieldControl('')
const keyword = createUiFieldControl('')
const stacked = createUiFieldControl(
  2,
  createUiNumberCodec({ locale: 'en-US' }),
)
const options = new URLSearchParams(location.search)
document.documentElement.dir = options.get('direction') ?? 'ltr'
const app = createUiApplication({
  render: () =>
    h('div', { style: { inlineSize: 'min(100%, 220px)' } }, [
      h(
        UiStrategy,
        {
          use: [
            uiControlSize(-2),
            ...(options.has('together') ? [uiFieldHelp('together')] : []),
          ],
        },
        () => [
          h(UiField, { field, label: 'Quantity', help: 'Quantity help' }, () =>
            h(UiNumberInput, { variant: 'split' }),
          ),
          h(UiField, { field: notes, label: 'Notes', help: 'Notes help' }, () =>
            h(UiTextInput),
          ),
          h(
            UiField,
            { field: keyword, label: 'Keyword', help: 'Keyword help' },
            () => h(UiInputFrame, () => h(UiTextInput)),
          ),
          h(UiField, { field: stacked, label: 'Stacked quantity' }, () =>
            h(UiNumberInput),
          ),
          h('div', { 'data-testid': 'native-stack' }, [
            h(VNumberInput, {
              modelValue: 2,
              label: 'Native quantity',
              controlVariant: 'stacked',
              density: 'compact',
              inset: true,
              hideDetails: true,
            }),
          ]),
          h('div', { 'data-testid': 'native-split' }, [
            h(VNumberInput, {
              modelValue: 2,
              label: 'Native split quantity',
              min: 1,
              max: 3,
              controlVariant: 'split',
              density: 'compact',
              inset: true,
              hideDetails: true,
            }),
          ]),
        ],
      ),
    ]),
})
const host = document.body.appendChild(document.createElement('div'))
void app.ui.ready.then(() => app.mount(host))
