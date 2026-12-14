<script setup lang="ts">
  import {
    UiButtonGroupHost,
    useUiZView,
    type UiButtonGroupViewProps,
  } from '@uninterface/uninterface/backend'
  import { VBtnGroup } from 'vuetify/components/VBtnGroup'

  defineProps<UiButtonGroupViewProps>()
  useUiZView()
</script>
<template>
  <UiButtonGroupHost class="vuetify-button-group">
    <VBtnGroup
      :direction="orientation"
      divided
      border
      variant="flat"
    >
      <slot />
    </VBtnGroup>
  </UiButtonGroupHost>
</template>
