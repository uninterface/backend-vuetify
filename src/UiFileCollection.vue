<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import type { UiFileCollectionViewProps } from '@uninterface/uninterface/backend'
  import { VBtn } from 'vuetify/components/VBtn'
  defineProps<UiFileCollectionViewProps>()
</script>
<template>
  <ul class="vuetify-file-collection">
    <li
      v-for="file in files"
      :key="file.key"
    >
      <slot :file="file" />
      <div
        v-if="$slots.actions || removable"
        data-ui-move-line
      >
        <VBtn
          v-if="removable"
          type="button"
          :disabled="disabled"
          :aria-label="`${removeLabel}: ${file.name}`"
          @click="remove(file.key)"
        >
          {{ removeLabel }}
        </VBtn>
        <slot
          name="actions"
          :file="file"
        />
      </div>
    </li>
  </ul>
</template>
