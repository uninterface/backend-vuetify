import { test } from 'node:test'
import assert from 'node:assert/strict'
import { withBuiltDomFixture } from '@uninterface/testing/jsdom'
import { build } from './fixture-build.mjs'

test('vuetify: native pagination is used for bounded numbered sources', async () => {
  await withBuiltDomFixture(
    build,
    new URL('./fixtures/paginator-presentation.ts', import.meta.url),
    async ({ mountNumberedPaginator }) => {
      const fixture = await mountNumberedPaginator()
      try {
        const nav = fixture.host.querySelector('nav[aria-label="Pages"]')
        assert.ok(nav)
        assert.ok(nav.querySelector('.v-pagination .v-pagination__list'))
        assert.ok(
          nav.querySelectorAll('.v-pagination__item').length <= 7,
          'native bounded page window includes ellipses without expanding to the viewport width',
        )
        assert.equal(
          nav.querySelector('input[type="number"]'),
          null,
          'native page buttons replace the custom page input',
        )
        await fixture.load(0)
        const controls = [...nav.querySelectorAll('button')]
        assert.equal(controls.length, 4)
        assert.ok(controls.every((button) => button.disabled))
        assert.ok(controls.every((button) => button.querySelector('svg')))
        assert.equal(
          nav.querySelector('[aria-current="page"], [aria-current="true"]'),
          null,
        )
        assert.ok(
          controls.every((button) =>
            button.classList.contains('v-btn--variant-text'),
          ),
        )
        assert.ok(
          controls.every((button) => button.closest('.v-pagination__list')),
        )
        await fixture.load(undefined)
        const next = nav.querySelector('button[aria-label="Next"]')
        assert.equal(next?.disabled, false)
        assert.match(nav.textContent, /Page 1/)
        next.click()
        await new Promise((resolve) => setTimeout(resolve, 0))
        assert.match(nav.textContent, /Page 2/)
        assert.equal(
          nav.querySelector('button[aria-label="Next"]')?.disabled,
          true,
        )
        assert.deepEqual(Array.from(fixture.errors), [])
      } finally {
        fixture.dispose()
      }
    },
  )
})
