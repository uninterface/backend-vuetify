import { expect, test, type Locator } from '@playwright/test'
import { waitForPresentation } from '@uninterface/testing/playwright'
import { createBrowserFixture } from '@uninterface/testing/fixture-build'
import { build } from './fixture-build.mjs'

const openFixture = createBrowserFixture(
  build,
  new URL('./fixtures/text-direction.ts', import.meta.url),
)

async function textEdge(locator: Locator) {
  await waitForPresentation(locator)
  return locator.evaluate((element) => {
    const range = document.createRange()
    range.selectNodeContents(element)
    const { left, right } = range.getBoundingClientRect()
    const section = element.closest('section')!.getBoundingClientRect()
    return left - section.left < section.right - right ? 'left' : 'right'
  })
}

for (const locale of ['ar', 'en']) {
  for (const kind of ['input', 'textarea', 'frame']) {
    test(`${kind} follows local direction while editing in ${locale}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 320, height: 600 })
      await openFixture(page, { kind, locale })
      const invoice = page.getByTestId('invoice')
      const editor = invoice.getByRole('textbox', { name: 'الفاتورة' })
      const message = 'يرجى إدخال رقم الفاتورة'
      await expect(editor).toHaveJSProperty(
        'localName',
        kind === 'textarea' ? 'textarea' : 'input',
      )
      await editor.fill('مراجعة 42')
      await invoice.getByRole('button', { name: 'تحقق' }).click()
      const error = invoice.getByText(message, { exact: true })
      await expect(error).toBeVisible()
      await editor.focus()
      const selectDraft = () =>
        editor.evaluate((node: HTMLInputElement | HTMLTextAreaElement) =>
          node.setSelectionRange(2, 5),
        )
      await selectDraft()

      async function checkEditor(direction: 'rtl' | 'ltr') {
        await expect(invoice).toHaveCSS('direction', direction)
        await expect(editor).toHaveCSS('direction', direction)
        const edge = direction === 'rtl' ? 'right' : 'left'
        for (const part of [
          invoice.locator('.v-field-label--floating'),
          error,
        ]) {
          await expect(part).toHaveCSS('direction', direction)
          await expect(part).toBeVisible()
          expect(await textEdge(part)).toBe(edge)
        }
        await expect(editor).toHaveAccessibleDescription(message)
        await expect(editor).toHaveAttribute('aria-invalid', 'true')
        await expect(editor).toBeFocused()
        await expect(editor).toHaveValue('مراجعة 42')
        await expect(editor).toHaveJSProperty('selectionStart', 2)
        await expect(editor).toHaveJSProperty('selectionEnd', 5)
        await editor.evaluate((node: HTMLInputElement | HTMLTextAreaElement) =>
          node.setSelectionRange(3, 3),
        )
        // Browsers can navigate mixed text in logical or visual order.
        await editor.press('ArrowLeft')
        const offset = await editor.evaluate(
          (node: HTMLInputElement | HTMLTextAreaElement) => node.selectionStart,
        )
        expect([2, 4]).toContain(offset)
        await editor.press('ArrowRight')
        await expect(editor).toHaveJSProperty('selectionStart', 3)
        await selectDraft()
      }

      const inherited = locale === 'ar' ? 'rtl' : 'ltr'
      const override = inherited === 'rtl' ? 'ltr' : 'rtl'
      await checkEditor(inherited)
      await invoice.evaluate(
        (node, dir) => node.setAttribute('dir', dir),
        override,
      )
      await checkEditor(override)
      await invoice.evaluate((node) => node.removeAttribute('dir'))
      await checkEditor(inherited)
    })
  }
}
