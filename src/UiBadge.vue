<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import type { UiBadgeViewProps } from '@uninterface/uninterface/backend'
  import { useControlSize } from './controlSize'
  defineProps<UiBadgeViewProps>()
  const controlSize = useControlSize('UiBadge')
  import { VChip } from 'vuetify/components/VChip'
  const variants = {
    filled: 'flat',
    soft: 'tonal',
    outline: 'outlined',
  } as const
</script>
<template>
  <VChip
    class="vuetify-badge"
    :color="color === 'danger' ? 'error' : color"
    :variant="variant && variants[variant]"
    :size="controlSize"
    :closable="false"
    :ripple="false"
    :draggable="false"
  >
    <slot />
  </VChip>
</template>
