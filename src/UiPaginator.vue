<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()
  import {
    useUiCollectionFooterNavigation,
    useUiCollectionFooterCompact,
  } from '@uninterface/uninterface/backend'
  const footerCompact = useUiCollectionFooterCompact()

  import { computed } from 'vue'
  import { useUiResponsive } from '@uninterface/uninterface'
  import { VPagination } from 'vuetify/components/VPagination'
  import { VBtn } from 'vuetify/components/VBtn'
  import type { UiPaginatorViewProps } from '@uninterface/uninterface/backend'
  const props = defineProps<UiPaginatorViewProps>()
  const footerWidth = useUiCollectionFooterNavigation(
    () => (4 + Math.min(props.pageCount ?? 1, 7)) * 3.625,
    () => 18.125 + Math.max(0, String(props.page ?? 1).length - 2) * 0.65,
  )
  // Native auto sizing initially uses viewport width, which can expand a
  // content-sized footer to a full row before siblings receive their space.
  const { context } = useUiResponsive()
  const compact = computed(
    () => footerCompact?.value ?? context.value === 'mobile',
  )
  const numbered = computed(
    () =>
      props.page !== undefined &&
      props.pageCount !== undefined &&
      props.pageCount > 0 &&
      props.page <= props.pageCount &&
      props.canJump,
  )
  const relativeControls = computed(() =>
    numbered.value
      ? []
      : ([
          {
            slot: 'first',
            label: props.firstLabel,
            enabled: props.canFirst,
            run: props.first,
          },
          {
            slot: 'prev',
            label: props.previousLabel,
            enabled: props.canPrevious,
            run: props.previous,
          },
          {
            slot: 'next',
            label: props.nextLabel,
            enabled: props.canNext,
            run: props.next,
          },
          {
            slot: 'last',
            label: props.lastLabel,
            enabled: props.canLast,
            run: props.last,
          },
        ] as const),
  )
</script>
<template>
  <nav
    class="vuetify-paginator"
    :data-compact="compact ? '' : undefined"
    :aria-label="label"
    :aria-busy="pending"
  >
    <VPagination
      show-first-last-page
      tag="div"
      role="group"
      :aria-label="label"
      :model-value="numbered ? page : undefined"
      :length="numbered ? pageCount : 0"
      :total-visible="
        compact
          ? Math.max(
              1,
              Math.min(5, Math.floor(((footerWidth ?? 290) - 232) / 58) - 2),
            )
          : 5
      "
      :disabled="pending"
      @update:model-value="numbered && goTo($event)"
    >
      <template
        v-for="control in relativeControls"
        :key="control.slot"
        #[control.slot]="{ icon }"
      >
        <span
          v-if="control.slot === 'next' && pageLabel"
          :aria-label="pageLabel"
        >
          {{ compact ? page : pageLabel }}
        </span>
        <VBtn
          type="button"
          variant="text"
          :icon="icon"
          :disabled="!control.enabled"
          :aria-label="control.label"
          @click="control.run"
        />
      </template>
    </VPagination>
  </nav>
</template>
