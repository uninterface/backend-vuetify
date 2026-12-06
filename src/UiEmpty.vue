<script setup lang="ts">
  import { uiNativeAttributes } from '@uninterface/uninterface/backend'
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import { VEmptyState } from 'vuetify/components/VEmptyState'
  import type { UiEmptyViewProps } from '@uninterface/uninterface/backend'
  defineOptions({ inheritAttrs: false })
  defineProps<UiEmptyViewProps>()
  function emptyAttributes(attrs: Record<string, unknown>) {
    const { title, ...forwarded } = uiNativeAttributes(attrs, 'root')
    // Force the advisory title onto the DOM root instead of VEmptyState's heading.
    return { ...forwarded, '^title': title }
  }
</script>
<template>
  <VEmptyState
    v-bind="emptyAttributes($attrs)"
    class="vuetify-empty"
  >
    <template #text>
      <slot>{{ label }}</slot>
    </template>
    <template
      v-if="$slots.icon"
      #media
    >
      <slot name="icon" />
    </template>
    <template
      v-if="$slots.actions"
      #actions
    >
      <slot name="actions" />
    </template>
  </VEmptyState>
</template>
