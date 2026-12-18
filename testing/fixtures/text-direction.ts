import '@uninterface/backend/style.css'
import '@uninterface/uninterface/style.css'
import {
  createUiFieldControl,
  UiApp,
  UiField,
  UiInputFrame,
  UiTextInput,
} from '@uninterface/uninterface'
import { createUiApplication } from '@uninterface/uninterface/setup'
import { h } from 'vue'

const options = new URLSearchParams(location.search)
const kind = options.get('kind')
const locale = options.get('locale') ?? 'ar'
const field = createUiFieldControl('', undefined, [
  () => 'يرجى إدخال رقم الفاتورة',
])
const app = createUiApplication(
  {
    render: () =>
      h(UiApp, () =>
        h('section', { 'data-testid': 'invoice' }, [
          h(UiField, { field, label: 'الفاتورة' }, () =>
            kind === 'frame'
              ? h(UiInputFrame, () => h(UiTextInput))
              : h(UiTextInput, { multiline: kind === 'textarea' }),
          ),
          h('button', { onClick: () => field.validate() }, 'تحقق'),
        ]),
      ),
  },
  { document, i18n: { locale } },
)
const host = document.body.appendChild(document.createElement('div'))
void app.ui.ready.then(() => app.mount(host))
