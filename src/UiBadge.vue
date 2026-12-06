<script setup lang="ts">
  import { uiNativeAttributes } from '@uninterface/uninterface/backend'
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import type { UiBadgeViewProps } from '@uninterface/uninterface/backend'
  import { useControlSize } from './controlSize'
  defineOptions({ inheritAttrs: false })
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
  <!-- VChip stays passive with link off and still reports native clicks. -->
  <VChip
    v-bind="uiNativeAttributes($attrs, 'root')"
    class="vuetify-badge"
    tag="span"
    :link="false"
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
