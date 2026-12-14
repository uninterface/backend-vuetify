<script setup lang="ts">
  import { UiButtonHost } from '@uninterface/uninterface/backend'
  import { ref } from 'vue'
  import {
    useUiZView,
    useUiToggleButtonPresentation,
    focusUiTarget,
    type UiToggleButtonViewProps,
  } from '@uninterface/uninterface/backend'
  import { useControlSize } from './controlSize'
  import { VBtn } from 'vuetify/components/VBtn'
  import { VProgressCircular } from 'vuetify/components/VProgressCircular'

  defineOptions({ inheritAttrs: false })
  const props = defineProps<UiToggleButtonViewProps>()
  defineEmits<{ request: [next: boolean] }>()
  useUiZView()
  const { targetAttrs, width } = useUiToggleButtonPresentation(props)
  const controlSize = useControlSize('UiButton')
  const element = ref<{ $el: HTMLElement }>()
  defineExpose({
    focus: () =>
      focusUiTarget(
        () => element.value?.$el,
        () => props.readonly || props.disabled,
      ),
  })
</script>
<template>
  <UiButtonHost
    :status="loading ? loadingLabel : ''"
    status-class="vuetify-sr-only vuetify-button-status"
    class="vuetify-button-host"
    :data-ui-button-width="width()"
    :data-ui-control-frame="frame?.owner"
  >
    <VBtn
      ref="element"
      v-bind="targetAttrs()"
      :aria-pressed="pressed"
      @click="$emit('request', !pressed)"
      type="button"
      :size="controlSize"
      :loading="loading"
      tag="button"
      class="vuetify-button vuetify-toggle-button"
      :block="width() === 'full'"
      :active="pressed"
      :active-color="color === 'danger' ? 'error' : (color ?? 'primary')"
      :variant="pressed ? 'tonal' : 'text'"
      :icon="iconOnly"
      :rounded="iconOnly || undefined"
    >
      <template
        v-if="$slots.icon && !iconOnly"
        #prepend
      >
        <span
          class="vuetify-button-icon"
          aria-hidden="true"
        >
          <slot name="icon" />
        </span>
      </template>
      <span
        v-if="$slots.icon && iconOnly"
        class="vuetify-button-icon"
        aria-hidden="true"
      >
        <slot name="icon" />
      </span>
      <span
        class="vuetify-button-label"
        :class="{ 'vuetify-sr-only vuetify-button-label-hidden': iconOnly }"
      >
        <slot />
      </span>
      <template #loader>
        <VProgressCircular
          indeterminate
          :width="2"
          aria-hidden="true"
        />
      </template>
    </VBtn>
  </UiButtonHost>
</template>
