<script setup lang="ts">
  import { UiButtonHost } from '@uninterface/uninterface/backend'
  import { uiNativeAttributes } from '@uninterface/uninterface/backend'
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import { useControlSize } from './controlSize'
  import { computed, inject, ref, useAttrs } from 'vue'
  import { numberInputVariantKey } from './numberInputPresentation'
  import {
    focusUiTarget,
    useUiButtonPresentation,
  } from '@uninterface/uninterface/backend'
  import { VProgressCircular } from 'vuetify/components/VProgressCircular'
  import { VBtn } from 'vuetify/components/VBtn'
  import { VDivider } from 'vuetify/components/VDivider'
  import { VIcon } from 'vuetify/components/VIcon'
  import type { UiButtonViewProps } from '@uninterface/uninterface/backend'
  defineOptions({ inheritAttrs: false })
  const props = withDefaults(defineProps<UiButtonViewProps>(), {
    color: 'secondary',
  })
  const element = ref<{ $el: HTMLElement }>()
  defineExpose({
    focus: () =>
      focusUiTarget(
        () => element.value?.$el,
        () => Boolean(props.disabled || props.loading),
      ),
  })
  const {
    variant: buttonVariant,
    width: buttonWidth,
    iconOnly,
    hint,
  } = useUiButtonPresentation(props, { collectionActionVariant: 'bordered' })
  const controlSize = useControlSize('UiButton')
  const attrs = useAttrs()
  const numberVariant = inject(numberInputVariantKey, undefined)
  const numeric = computed(
    () => numberVariant?.value && Boolean(attrs['data-ui-number-step']),
  )
  const stepIcon = computed(() => {
    const increase = attrs['data-ui-number-step'] === 'increase'
    if (numberVariant?.value === 'split') return increase ? '$plus' : '$minus'
    return increase ? '$collapse' : '$expand'
  })
</script>
<template>
  <UiButtonHost
    :status="loading ? loadingLabel : ''"
    status-class="vuetify-sr-only vuetify-button-status"
    class="vuetify-button-host"
    :data-ui-button-width="buttonWidth()"
    :data-ui-control-frame="frame?.owner"
  >
    <VBtn
      :block="
        buttonWidth() === undefined ? undefined : buttonWidth() === 'full'
      "
      :size="
        numeric
          ? numberVariant === 'stack'
            ? 'small'
            : 'default'
          : controlSize
      "
      ref="element"
      class="vuetify-button"
      v-bind="uiNativeAttributes(attrs, 'button')"
      tag="button"
      :type="type"
      :form="form"
      :title="hint()"
      :data-ui-button-variant="buttonVariant()"
      :color="
        numeric || buttonVariant() === 'neutral'
          ? ''
          : color === 'danger'
            ? 'error'
            : color
      "
      :style="
        buttonVariant() === 'neutral'
          ? {
              '--vuetify-button-neutral-color':
                'rgb(var(--v-theme-' +
                (color === 'danger' ? 'error' : color) +
                '))',
            }
          : undefined
      "
      :variant="
        buttonVariant() === undefined
          ? undefined
          : (
              {
                filled: 'flat',
                outline: 'outlined',
                neutral: 'outlined',
                soft: 'tonal',
                text: 'text',
                icon: 'text',
              } as const
            )[buttonVariant()!]
      "
      :icon="Boolean(numeric) || iconOnly()"
      :disabled="disabled || loading"
      :loading="loading"
      :aria-busy="loading || undefined"
    >
      <template
        v-if="$slots.icon && !iconOnly()"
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
        v-if="$slots.icon && iconOnly()"
        class="vuetify-button-icon"
        aria-hidden="true"
      >
        <slot name="icon" />
      </span>
      <VIcon
        v-if="numeric"
        :icon="stepIcon"
        aria-hidden="true"
      />
      <span
        v-else
        class="vuetify-button-label"
        :class="{ 'vuetify-sr-only vuetify-button-label-hidden': iconOnly() }"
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
    <VDivider
      v-if="
        numeric &&
        (numberVariant === 'split' ||
          attrs['data-ui-number-step'] === 'decrease')
      "
      class="vuetify-number-step-divider"
      :vertical="numberVariant === 'split'"
      length="55%"
      aria-hidden="true"
    />
  </UiButtonHost>
</template>
