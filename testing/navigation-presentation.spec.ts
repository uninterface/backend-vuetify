import { test, expect } from '@playwright/test'
import { waitForPresentation } from '@uninterface/testing/playwright'
import { createBrowserFixture } from '@uninterface/testing/fixture-build'
import { build } from './fixture-build.mjs'

const openFixture = createBrowserFixture(
  build,
  new URL('./fixtures/travel-navigation-browser.ts', import.meta.url),
)

test('navbar submenu uses native links without prose bullets or underlines', async ({
  page,
}) => {
  await openFixture(page, { links: 'true' })
  await expect(page.locator('[data-prose] a')).toHaveCSS(
    'text-decoration-line',
    'underline',
  )
  const trigger = page.getByRole('button', { name: 'Examples', exact: true })
  await trigger.click()
  const link = page.getByRole('link', { name: 'Dates and times', exact: true })
  await expect(link).toBeVisible()
  await expect(link).toHaveClass(/v-list-item/)
  await expect(link).toHaveAttribute('aria-current', 'page')
  const list = page.locator('.v-list.vuetify-entry-list').filter({ has: link })
  await expect(list).toHaveCSS('list-style-type', 'none')
  await expect(list).toHaveCSS('margin-top', '0px')
  await expect(list.locator(':scope > li').first()).toHaveCSS(
    'list-style-type',
    'none',
  )
  await expect(link).toHaveCSS('text-decoration-line', 'none')
  await link.hover()
  await expect(link).toHaveCSS('text-decoration-line', 'none')
  await link.focus()
  await expect(link).toHaveCSS('text-decoration-line', 'none')
  await link.press('Escape')
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
})

test('persistent navigation keeps buttons and links inside list items', async ({
  page,
}) => {
  await openFixture(page, { mode: 'vertical-tree' })
  const list = page.getByRole('list', { name: 'Travel navigation' })
  const items = list.getByRole('listitem')
  const button = (name: string) =>
    items.getByRole('button', { name, exact: true })
  const overview = button('Overview')
  const destinations = button('Destinations')
  await expect(overview).toHaveAttribute('aria-current', 'page')
  await expect(overview).toHaveJSProperty('tagName', 'BUTTON')
  await overview.press('ArrowDown')
  await expect(destinations).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(destinations).toHaveAttribute('aria-expanded', 'true')
  const child = list
    .getByRole('list')
    .getByRole('listitem')
    .getByRole('button', { name: 'All destinations' })
  await expect(child).toHaveAccessibleDescription('Browse by region')
  await page.keyboard.press('ArrowDown')
  await expect(child).toBeFocused()
  await page.keyboard.press('Space')
  await expect(child).toHaveAttribute('aria-current', 'page')
  await expect(overview).not.toHaveAttribute('aria-current')
  await expect(page.getByRole('heading')).toHaveText('All destinations')

  const journal = button('Travel journal')
  const saved = button('Saved trips')
  await expect(saved).toBeDisabled()
  await journal.press('ArrowDown')
  await expect(button('Essentials')).toBeFocused()
  await page.keyboard.press('ArrowDown')
  const guide = items.getByRole('link', { name: 'Travel guide' })
  await expect(guide).toBeFocused()
  await expect(guide).toHaveJSProperty('tagName', 'A')
  await expect(guide).toHaveAttribute('href', '#guide')
  const map = items.getByRole('link', { name: 'Map' })
  await expect(map).toBeDisabled()
  await expect(map).not.toHaveAttribute('href')
  await page.keyboard.press('Enter')
  await expect(guide).toHaveAttribute('aria-current', 'page')
  await page.keyboard.press('Home')
  await expect(overview).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(overview).toHaveAttribute('aria-current', 'page')
})

for (const mode of ['vertical-tree', 'vertical-popup', 'icon-popup']) {
  test(`navigation row geometry in ${mode}`, async ({ page }) => {
    await openFixture(page, { mode })
    const entry = (key: string) =>
      page.locator(`[data-entry-key="${key}"]:visible`)
    const equalWidths = async (keys: string[]) => {
      const rows = keys.map(entry)
      for (const row of rows) await waitForPresentation(row)
      const handles = await Promise.all(rows.map((row) => row.elementHandle()))
      const widths = await page.evaluate(
        (elements) => elements.map((el) => el!.getBoundingClientRect().width),
        handles,
      )
      expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(1)
    }
    const spacing = async (key: string) => {
      const geometry = await entry(key).evaluate((row) => {
        const icon = row.querySelector(
          ':scope > .v-list-item__prepend > .v-icon',
        )!
        const spacer = icon.nextElementSibling!
        const copy = row.querySelector(':scope > .v-list-item__content')!
        const rtl = getComputedStyle(row).direction === 'rtl'
        const iconBox = icon.getBoundingClientRect()
        const textBox = copy.getBoundingClientRect()
        return {
          gap: rtl
            ? iconBox.left - textBox.right
            : textBox.left - iconBox.right,
          nativeGap: spacer.getBoundingClientRect().width,
        }
      })
      expect(geometry.nativeGap).toBeGreaterThan(0)
      expect(Math.abs(geometry.gap - geometry.nativeGap)).toBeLessThanOrEqual(1)
    }
    await equalWidths(['overview', 'destinations', 'travelJournal'])
    for (const key of ['overview', 'destinations', 'essentials']) {
      const rootGeometry = await entry(key).evaluate((row) => {
        const bounds = row.getBoundingClientRect()
        const icon = row.querySelector('[data-icon]')!.getBoundingClientRect()
        return {
          height: bounds.height,
          iconHeight: icon.height,
          iconCenter: icon.top + icon.height / 2 - bounds.top,
        }
      })
      expect(Math.abs(rootGeometry.height - 32)).toBeLessThanOrEqual(1)
      expect(rootGeometry.iconHeight).toBeCloseTo(24, 0)
      expect(Math.abs(rootGeometry.iconCenter - 16)).toBeLessThanOrEqual(1)
    }
    if (mode === 'icon-popup') {
      for (const key of ['overview', 'destinations']) {
        const centerError = await entry(key).evaluate((row) => {
          const outer = row.getBoundingClientRect()
          const icon = row
            .querySelector('.vuetify-entry-icon')!
            .getBoundingClientRect()
          return Math.abs(
            (outer.left + outer.right) / 2 - (icon.left + icon.right) / 2,
          )
        })
        expect(centerError).toBeLessThanOrEqual(1)
      }
    } else await spacing('overview')
    await entry('destinations').click()
    await expect(entry('asia')).toBeVisible()
    await equalWidths(['allDestinations', 'asia', 'nearby'])
    await spacing('asia')
    await spacing('allDestinations')
    await entry('asia').click()
    await expect(entry('singapore')).toBeVisible()
    await equalWidths(['japan', 'singapore', 'thailand'])
    await spacing('singapore')
    if (mode === 'vertical-tree') {
      for (const [before, after] of [
        ['travelJournal', 'saved'],
        ['asia', 'japan'],
        ['japan', 'singapore'],
      ] as const) {
        const previous = (await entry(before).boundingBox())!
        const next = (await entry(after).boundingBox())!
        expect(next.y - previous.y - previous.height).toBeCloseTo(4, 0)
      }
      const rows = await Promise.all(
        ['destinations', 'asia', 'singapore'].map((key) =>
          entry(key).evaluate((row) => {
            const bounds = row.getBoundingClientRect()
            const label = row
              .querySelector('.v-list-item-title')!
              .getBoundingClientRect()
            const icon = row
              .querySelector(':scope > .v-list-item__prepend > .v-icon')!
              .getBoundingClientRect()
            return {
              end: bounds.right,
              labelStart: label.left,
              iconStart: icon.left,
              iconHeight: icon.height,
              height: bounds.height,
            }
          }),
        ),
      )
      for (let depth = 1; depth < rows.length; depth++) {
        // Native slim nesting aligns the child's icon with its parent's text.
        expect(
          Math.abs(rows[depth].iconStart - rows[depth - 1].labelStart),
        ).toBeLessThanOrEqual(1)
      }
      for (const row of rows) {
        expect(row.height).toBeCloseTo(32, 0)
        expect(row.iconHeight).toBeCloseTo(24, 0)
      }
      expect(
        Math.max(...rows.map((row) => row.end)) -
          Math.min(...rows.map((row) => row.end)),
      ).toBeLessThanOrEqual(1)
      await expect(
        page.locator('.vuetify-navigation-tree:visible .v-list'),
      ).toHaveCount(0)
    }
    await entry('singapore').click()
    await expect(
      page.getByTestId('navigation-content').getByRole('heading', { level: 3 }),
    ).toHaveText('Singapore')
  })
}

for (const dir of ['ltr', 'rtl']) {
  test(`vertical navigation follows the rail width in ${dir.toUpperCase()}`, async ({
    page,
  }) => {
    await openFixture(page, { dir, mode: 'icon-popup', geometry: '1' })
    const surface = page.locator('[data-navigation-mode]')
    const rootFontSize = await page
      .locator('html')
      .evaluate((html) => parseFloat(getComputedStyle(html).fontSize))
    const modes = ['icon-popup', 'vertical-tree', 'vertical-popup'] as const
    const keys = ['overview', 'destinations', 'essentials']

    for (const { label, width } of [
      { label: undefined, width: 4 * rootFontSize },
      { label: 'Rail width 40px', width: 40 },
      { label: 'Rail width 5rem', width: 5 * rootFontSize },
    ]) {
      if (label) await page.getByRole('button', { name: label }).click()
      for (const mode of modes) {
        await page.getByRole('button', { name: mode, exact: true }).click()
        await expect(surface).toHaveAttribute('data-navigation-mode', mode)
        await waitForPresentation(surface)
        const rows = await surface
          .locator(keys.map((key) => `[data-entry-key="${key}"]`).join(', '))
          .evaluateAll((entries) =>
            entries.map((entry) => {
              const menu = entry.closest('[data-navigation-mode]')!
              const bounds = menu.getBoundingClientRect()
              const row = entry.getBoundingClientRect()
              const icon = entry
                .querySelector('[data-icon]')!
                .getBoundingClientRect()
              const center = icon.left + icon.width / 2
              return {
                direction: getComputedStyle(entry).direction,
                inlineCenter:
                  getComputedStyle(menu).direction === 'rtl'
                    ? bounds.right - center
                    : center - bounds.left,
                rowWidth: row.width,
                rowCenterError: Math.abs(center - (row.left + row.width / 2)),
                iconWidth: icon.width,
              }
            }),
          )
        expect(rows).toHaveLength(keys.length)
        for (const row of rows) {
          expect(row.direction).toBe(dir)
          expect(Math.abs(row.inlineCenter - width / 2)).toBeLessThanOrEqual(1)
          expect(row.iconWidth).toBeCloseTo(24, 0)
          if (mode === 'icon-popup') {
            expect(row.rowWidth).toBeCloseTo(width, 0)
            expect(row.rowCenterError).toBeLessThanOrEqual(1)
          }
        }
      }
    }
  })
}
