<script setup lang="ts">
  import type { UiCollectionRow } from '@uninterface/uninterface/backend'
  import TableRowCheck from './TableRowCheck.vue'
  import { VBtn } from 'vuetify/components/VBtn'
  defineProps<{
    selectionRow?: UiCollectionRow
    depth: number
    label: string
    expanded: boolean
    branch: boolean
    disabled: boolean
    current: boolean
    busy: boolean
  }>()
  defineEmits<{ toggle: [] }>()
</script>
<template>
  <div
    data-ui-move-node
    class="vuetify-tree-cell"
    :style="{ '--vuetify-tree-level': depth - 1 }"
    :aria-current="current || undefined"
    :aria-busy="busy || undefined"
  >
    <VBtn
      v-if="branch"
      data-ui-tree-disclosure
      :aria-expanded="expanded"
      :aria-label="label"
      :disabled="disabled"
      @click.stop="$emit('toggle')"
      type="button"
      density="compact"
      variant="text"
      :icon="expanded ? '$treeviewCollapse' : '$treeviewExpand'"
    />
    <span
      v-else
      class="vuetify-tree-branch-space"
    >
      <span class="vuetify-sr-only">{{ label }}</span>
    </span>
    <TableRowCheck
      v-if="selectionRow"
      :row="selectionRow"
    />
    <slot />
  </div>
</template>
