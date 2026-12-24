<script setup lang="ts">
  import TableCheckbox from './TableCheckbox.vue'
  import type { UiCollectionRow } from '@uninterface/uninterface/backend'
  import { VRadio } from 'vuetify/components/VRadio'
  defineProps<{ row: UiCollectionRow }>()
</script>
<template>
  <VRadio
    v-if="row.radio"
    :aria-busy="row.context.selectionPending || undefined"
    :aria-label="row.selectLabel"
    :model-value="row.context.selected"
    :disabled="row.context.selectionPending || !row.context.selectable"
    @update:model-value="row.context.requestSelected(true)"
  />
  <TableCheckbox
    v-else
    :aria-label="row.selectLabel"
    :aria-busy="row.context.selectionPending || undefined"
    :model-value="
      row.context.checkState
        ? row.context.checkState === 'checked'
        : row.context.selected
    "
    :indeterminate="row.context.checkState === 'mixed'"
    :disabled="row.context.selectionPending || !row.context.selectable"
    @update:model-value="row.context.requestSelected($event)"
  />
</template>
