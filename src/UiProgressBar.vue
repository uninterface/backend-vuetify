<script setup lang="ts">
  import {
    useUiZView,
    type UiProgressBarViewProps,
  } from '@uninterface/uninterface/backend'
  import { VProgressLinear } from 'vuetify/components/VProgressLinear'
  useUiZView()
  defineProps<UiProgressBarViewProps>()
</script>
<template>
  <div
    class="vuetify-progress-bar"
    data-ui-progress-bar
    :data-state="value === null ? 'indeterminate' : 'determinate'"
    role="progressbar"
    :aria-label="label"
    :aria-valuetext="valueText"
    aria-valuemin="0"
    :aria-valuemax="max"
    :aria-valuenow="value ?? undefined"
  >
    <!-- End the native segment animation without replacing the focused host. -->
    <VProgressLinear
      :key="value === null ? 'indeterminate' : 'determinate'"
      aria-hidden="true"
      role="presentation"
      :model-value="value ?? 0"
      :max="max"
      :indeterminate="value === null"
      :clickable="false"
      :color="color === 'danger' ? 'error' : color"
    />
  </div>
</template>
