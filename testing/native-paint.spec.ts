import { test, expect } from '@playwright/test'
import {
  createUiTest,
  expectContainedFocusPaint,
} from '@uninterface/testing/playwright'
import type { Locator, Page } from '@playwright/test'
import { uiTestAdapter } from './index'
import type { mount as mountProgress } from './fixtures/progress-bar'
import type { mount as mountSurfaces } from './fixtures/disabled-surfaces'
import { build } from './fixture-build.mjs'
import { createBrowserFixture } from '@uninterface/testing/fixture-build'
import type { send } from './fixtures/feedback-actions'

const openProgress = createBrowserFixture(
  build,
  new URL('./fixtures/progress-bar.ts', import.meta.url),
)
const openSurfaces = createBrowserFixture(
  build,
  new URL('./fixtures/disabled-surfaces.ts', import.meta.url),
)
const openFeedback = createBrowserFixture(
  build,
  new URL('./fixtures/feedback-actions.ts', import.meta.url),
)
const openSuggestions = createBrowserFixture(
  build,
  new URL('./fixtures/suggestions.ts', import.meta.url),
)
const openButtonIcons = createBrowserFixture(
  build,
  new URL('./fixtures/button-icons.ts', import.meta.url),
)

type ProgressPage = Window & {
  Fixture: { mount: typeof mountProgress }
  fixture: Awaited<ReturnType<typeof mountProgress>>
}
type SurfacesPage = Window & {
  Fixture: { mount: typeof mountSurfaces }
  fixture: Awaited<ReturnType<typeof mountSurfaces>>
}

test('icon-only actions use Vuetify icon sizing and honor explicit icon sizes', async ({
  page,
}) => {
  await openButtonIcons(page)
  for (const step of [-2, -1, 0, 1, 2]) {
    const row = page.getByTestId(`size-${step}`)
    const native = row.getByRole('button', { name: 'Native icon action' })
    const button = row.getByRole('button', { name: 'Icon action', exact: true })
    const nativeIcon = native.locator('.v-icon')
    const icon = button.locator('[data-icon]')
    const nativeBox = (await native.boundingBox())!
    const nativeIconBox = (await nativeIcon.boundingBox())!
    const box = (await button.boundingBox())!
    expect([box.width, box.height]).toEqual([nativeBox.width, nativeBox.height])
    await expect(icon).toHaveCSS('width', `${nativeIconBox.width}px`)
    await expect(icon).toHaveCSS('height', `${nativeIconBox.height}px`)
  }

  const labeledIcon = page
    .getByRole('button', { name: 'Labeled action' })
    .locator('[data-icon]')
  const labeledSize = await labeledIcon.evaluate(
    (element) => getComputedStyle(element).fontSize,
  )
  await expect(labeledIcon).toHaveCSS('width', labeledSize)
  await expect(labeledIcon).toHaveCSS('height', labeledSize)

  for (const size of ['20px', '1.25em', '1.25rem']) {
    const icon = page
      .getByRole('button', { name: `Icon action sized ${size}` })
      .locator('[data-icon]')
    await expect(icon).toHaveCSS('width', '20px')
    await expect(icon).toHaveCSS('height', '20px')
  }
})

test('progress colors use the native semantic palette', async ({ page }) => {
  await openProgress(page)
  await page.evaluate(async () => {
    const surface = window as unknown as ProgressPage
    surface.fixture = await surface.Fixture.mount()
  })
  const ui = createUiTest(page, uiTestAdapter)
  const bar = page.locator('#standalone')
  for (const color of [
    'primary',
    'success',
    'danger',
    'warning',
    'info',
    'secondary',
  ] as const) {
    await page.evaluate(async (color) => {
      const { fixture } = window as unknown as ProgressPage
      fixture.color.value = color
      await fixture.tick()
    }, color)
    const token = '--v-theme-' + (color === 'danger' ? 'error' : color)
    const expected = await bar.evaluate(
      (root, cssColor) => {
        const sample = document.createElement('span')
        sample.style.backgroundColor = cssColor
        root.append(sample)
        const paint = getComputedStyle(sample).backgroundColor
        sample.remove()
        return paint
      },
      'rgb(var(' + token + '))',
    )
    expect(
      await ui
        .progressBar(bar)
        .fill.evaluate((node) => getComputedStyle(node).backgroundColor),
    ).toBe(expected)
  }
})

async function focusedPaint(
  page: Page,
  name: 'frame' | 'upload',
  surface: Locator,
) {
  expect(
    await page.evaluate(
      (name) => (window as unknown as SurfacesPage).fixture.focus(name),
      name,
    ),
  ).toBe(true)
  await page.evaluate(async () => {
    await (window as unknown as SurfacesPage).fixture.flush()
    for (const animation of document.getAnimations())
      if (Number.isFinite(animation.effect?.getComputedTiming().endTime))
        animation.finish()
  })
  return measureSurfacePaint(surface)
}

test('upload and input frame use coordinated native focus paint', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await openSurfaces(page)
  await page.evaluate(async () => {
    const surface = window as unknown as SurfacesPage
    surface.fixture = await surface.Fixture.mount()
  })
  const ui = createUiTest(page, uiTestAdapter)
  const frameRoot = page.locator('[data-surface=frame] [data-ui-input-frame]')
  const uploadRoot = page.locator(
    '[data-surface=upload] [data-ui-upload-region]',
  )
  const frameSurface = ui.inputFrame(frameRoot).surface
  for (const mode of ['light', 'dark'] as const)
    for (const retained of [false, true]) {
      await page.evaluate(
        async ({ mode, retained }) => {
          const { fixture } = window as unknown as SurfacesPage
          fixture.mode(mode)
          await fixture.retained(retained)
        },
        { mode, retained },
      )
      const frame = await focusedPaint(page, 'frame', frameSurface)
      const upload = await focusedPaint(
        page,
        'upload',
        (await ui.uploadRegion(uploadRoot)).surface,
      )
      expect(upload.classes).toContain('v-field--focused')
      expect(frame.classes).toContain('v-field--focused')
    }
})

for (const boundary of ['input', 'dotted'] as const) {
  test(`the ${boundary} outlined upload paints its full floating label`, async ({
    page,
  }) => {
    await openSurfaces(page)
    await page.evaluate(async (boundary) => {
      const surface = window as unknown as SurfacesPage
      surface.fixture = await surface.Fixture.mount({
        outlined: true,
        boundary,
        extent: 'compact',
      })
    }, boundary)
    const host = page.locator('[data-surface=upload]')
    const region = host.getByRole('group', { name: 'Upload', exact: true })
    const before = host.locator('[data-before]')
    await before.evaluate((element) => {
      element.style.marginBlockEnd = '1rem'
    })
    const outline = region.locator('.v-field__outline')
    const borderStyle = boundary === 'dotted' ? 'dotted' : 'solid'
    await expect(outline.locator('.v-field__outline__start')).toHaveCSS(
      'border-top-style',
      borderStyle,
    )
    const notch = outline.locator('.v-field__outline__notch')
    const label = notch.getByText('Upload', { exact: true })
    await expect(label).toBeVisible()
    expect(
      await notch.evaluate((element) => ({
        topOpacity: getComputedStyle(element, '::before').opacity,
        bottomStyle: getComputedStyle(element, '::after').borderBottomStyle,
      })),
    ).toEqual({ topOpacity: '0', bottomStyle: borderStyle })

    const { chooser, chooserFocus } = await createUiTest(
      page,
      uiTestAdapter,
    ).uploadRegion(region)
    for (const forcedColors of ['none', 'active'] as const) {
      await page.emulateMedia({ forcedColors })
      await before.focus()
      await page.keyboard.press('Tab')
      await expect(chooser).toBeFocused()
      await expectContainedFocusPaint(chooserFocus)
      const labelPaint = await label.evaluate((element) => {
        const field = element.closest('.v-field')!.getBoundingClientRect()
        const bounds = element.getBoundingClientRect()
        // The native label ignores pointer events. Temporarily enable hit testing
        // to detect ancestor clipping where the label crosses the top border.
        element.style.pointerEvents = 'auto'
        try {
          const hit = document.elementFromPoint(
            bounds.left + bounds.width / 2,
            (bounds.top + field.top) / 2,
          )
          return {
            straddlesBorder:
              bounds.top < field.top && bounds.bottom > field.top,
            visibleAboveBorder: element.contains(hit),
          }
        } finally {
          element.style.removeProperty('pointer-events')
        }
      })
      expect(labelPaint).toEqual({
        straddlesBorder: true,
        visibleAboveBorder: true,
      })
    }

    const content = region.locator('.vuetify-upload-content')
    await expect(content).toHaveCSS('overflow', 'clip')
    const initialSize = await region.boundingBox()
    await page.evaluate(() =>
      (window as unknown as SurfacesPage).fixture.retained(true),
    )
    const remove = region.getByRole('button', { name: 'Remove file' })
    await expect(remove).toBeFocused()
    expect(await region.boundingBox()).toEqual(initialSize)
    expect(
      await content.evaluate((element) => element.scrollHeight),
    ).toBeLessThanOrEqual(
      await content.evaluate((element) => element.clientHeight + 1),
    )
  })
}

test('feedback footer uses its native action direction', async ({ page }) => {
  await openFeedback(page)
  for (const kind of ['toast', 'notification'] as const) {
    await page.evaluate((kind) => {
      return (
        window as unknown as { Fixture: { send: typeof send } }
      ).Fixture.send(kind)
    }, kind)
    await expect(page.locator('[data-ui-footer-actions]')).toHaveCSS(
      'flex-direction',
      'row-reverse',
    )
  }
})

test('autocomplete uses the native menu surface in light and dark mode', async ({
  page,
}) => {
  const backgrounds = []
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await openSuggestions(page)
    const input = page.getByRole('combobox', {
      name: 'Suggested name',
      exact: true,
    })
    await input.fill('Bir')
    const popup = page
      .locator('.v-menu > .v-overlay__content > .v-sheet')
      .filter({
        has: page.getByRole('option', { name: 'Birch', exact: true }),
      })
    await expect(popup).toBeVisible()
    await expect(popup).not.toHaveCSS('box-shadow', 'none')
    await expect(popup).not.toHaveCSS('border-top-left-radius', '0px')
    const background = await popup.evaluate(
      (node) => getComputedStyle(node).backgroundColor,
    )
    expect(background).not.toBe('rgba(0, 0, 0, 0)')
    backgrounds.push(background)
  }
  expect(new Set(backgrounds).size).toBe(2)
})

/** Report actual surface paint after the fixture's normal focus transition. */
function measureSurfacePaint(surface: Locator) {
  return surface.evaluate((element) => {
    const style = getComputedStyle(element)
    return {
      tag: element.tagName,
      classes: element.className,
      backgroundColor: style.backgroundColor,
      color: style.color,
      borderColor: style.borderColor,
      opacity: style.opacity,
      outlineColor: style.outlineColor,
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth,
      outlineOffset: style.outlineOffset,
      boxShadow: style.boxShadow,
    }
  })
}
