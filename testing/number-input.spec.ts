import { expect, test } from '@playwright/test'
import type { Locator } from '@playwright/test'
import { createBrowserFixture } from '@uninterface/testing/fixture-build'
import { build } from './fixture-build.mjs'

const openFixture = createBrowserFixture(
  build,
  new URL('./fixtures/number-input.ts', import.meta.url),
)

async function expectNativeButton(button: Locator, reference: Locator) {
  const glyph = button.locator('.v-icon')
  const nativeGlyph = reference.locator('.v-icon')
  await expect(glyph).toHaveClass((await nativeGlyph.getAttribute('class'))!)
  const bounds = (await button.boundingBox())!
  const nativeBounds = (await reference.boundingBox())!
  expect(bounds.width).toBeCloseTo(nativeBounds.width, 1)
  expect(bounds.height).toBeCloseTo(nativeBounds.height, 1)
  const icon = (await glyph.boundingBox())!
  const nativeIcon = (await nativeGlyph.boundingBox())!
  expect(icon.width).toBeCloseTo(nativeIcon.width, 1)
  expect(icon.height).toBeCloseTo(nativeIcon.height, 1)
  expect(icon.x - bounds.x).toBeCloseTo(nativeIcon.x - nativeBounds.x, 1)
  expect(icon.y - bounds.y).toBeCloseTo(nativeIcon.y - nativeBounds.y, 1)
}

async function helpPresentation(help: Locator) {
  return help.evaluate((message) => {
    const details = message.closest('.v-input__details')!
    const wrapper = details.closest('.v-input')!
    const help = message.getBoundingClientRect()
    const field = wrapper.getBoundingClientRect()
    const style = getComputedStyle(message)
    return {
      fontSize: style.fontSize,
      color: style.color,
      inset:
        style.direction === 'rtl'
          ? field.right - help.right
          : help.left - field.left,
    }
  })
}

for (const direction of ['ltr', 'rtl']) {
  test(`numeric input keeps its split inset layout in ${direction}`, async ({
    page,
  }) => {
    await openFixture(page, { direction })
    const group = page.getByRole('group', { name: 'Quantity', exact: true })
    const input = group.getByRole('spinbutton', { name: 'Quantity' })
    const decrease = group.getByRole('button', { name: 'Decrease value' })
    const increase = group.getByRole('button', { name: 'Increase value' })
    await expect(input).toHaveCSS('text-align', 'center')
    const quantityHelp = page.getByText('Quantity help', { exact: true })
    await expect(input).toHaveAccessibleDescription('Quantity help')
    const nativeHelp = await helpPresentation(
      page.getByText('Notes help', { exact: true }),
    )
    expect(await helpPresentation(quantityHelp)).toEqual(nativeHelp)
    expect(
      await helpPresentation(page.getByText('Keyword help', { exact: true })),
    ).toEqual(nativeHelp)
    await expect(
      page.getByRole('textbox', { name: 'Keyword', exact: true }),
    ).toHaveAccessibleDescription('Keyword help')
    const targets =
      direction === 'ltr'
        ? [decrease, input, increase]
        : [increase, input, decrease]
    const [left, center, right] = await Promise.all(
      targets.map(async (target) => (await target.boundingBox())!),
    )
    expect(left.x + left.width).toBeLessThanOrEqual(center.x)
    expect(center.x + center.width).toBeLessThanOrEqual(right.x)
    expect(center.x + center.width / 2).toBeCloseTo(
      (left.x + right.x + right.width) / 2,
      0,
    )
    expect(left.width).toBeCloseTo(right.width)
    expect(left.y).toBeCloseTo(right.y)
    const native = page.getByTestId('native-split')
    const surface = (await group.boundingBox())!
    const nativeSurface = (await native.locator('.v-field').boundingBox())!
    expect(surface.height).toBeCloseTo(nativeSurface.height, 0)
    const label = (await group
      .locator('..')
      .locator('.v-field-label--floating')
      .boundingBox())!
    const nativeLabel = (await native
      .locator('.v-field-label--floating')
      .boundingBox())!
    const labelInset =
      direction === 'rtl'
        ? surface.x + surface.width - label.x - label.width
        : label.x - surface.x
    expect(labelInset).toBeCloseTo(nativeLabel.x - nativeSurface.x, 1)
    await expectNativeButton(increase, native.getByTestId('increment'))
    await expectNativeButton(decrease, native.getByTestId('decrement'))
    for (const button of [decrease, increase]) {
      const divider = await button.evaluate((node) => {
        const host = node.parentElement!
        const rendered = getComputedStyle(host.querySelector('.v-divider')!)
        const size = parseFloat(rendered.blockSize)
        return {
          style: rendered.borderRightStyle,
          ratio: rendered.blockSize.endsWith('%')
            ? size / 100
            : size / host.getBoundingClientRect().height,
        }
      })
      expect(divider.style).toBe('solid')
      expect(divider.ratio).toBeCloseTo(0.55, 2)
    }
    await increase.click()
    await expect(input).toHaveValue('3')
    await expect(increase).toBeDisabled()
    await expect(input).toBeFocused()

    await input.fill('4')
    await input.press('Tab')
    await expect(input).toHaveAccessibleDescription(
      'The number is above the maximum.',
    )
    await expect(input).toHaveValue('4')
    await expect(quantityHelp).toBeHidden()
    await input.fill('2')
    await input.press('Tab')
    await expect(input).toHaveAccessibleDescription('Quantity help')
  })
}

test('the together strategy displays the quantity help and error once', async ({
  page,
}) => {
  await openFixture(page, { together: 'true' })
  const input = page.getByRole('spinbutton', { name: 'Quantity', exact: true })
  await input.fill('4')
  await input.press('Tab')
  await expect(input).toHaveAccessibleDescription(
    'Quantity help The number is above the maximum.',
  )
  await expect(page.getByText('Quantity help', { exact: true })).toHaveCount(1)
  await expect(
    page.getByText('The number is above the maximum.', { exact: true }),
  ).toHaveCount(1)
})

test('stack uses the native Vuetify icon buttons and compact field height', async ({
  page,
}) => {
  await openFixture(page)
  const frame = page.getByRole('group', { name: 'Stacked quantity' })
  const native = page.getByTestId('native-stack')
  await expect(frame.getByRole('spinbutton')).toHaveValue('2')
  const surface = (await frame.boundingBox())!
  const nativeSurface = (await native.locator('.v-field').boundingBox())!
  expect(surface.height).toBeCloseTo(nativeSurface.height, 1)
  for (const [direction, action] of [
    ['increment', 'Increase value'],
    ['decrement', 'Decrease value'],
  ]) {
    const button = frame.getByRole('button', { name: action })
    const reference = native.getByTestId(direction)
    await expectNativeButton(button, reference)
    const bounds = (await button.boundingBox())!
    const nativeBounds = (await reference.boundingBox())!
    expect(bounds.y - surface.y).toBeCloseTo(
      nativeBounds.y - nativeSurface.y,
      1,
    )
    await button.click()
  }
  await expect(frame.getByRole('spinbutton')).toHaveValue('2')
})
