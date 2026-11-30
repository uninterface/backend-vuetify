<script setup lang="ts">
  import {
    useUiZView,
    type UiIndicatorViewProps,
  } from '@uninterface/uninterface/backend'
  import { computed } from 'vue'
  import 'vuetify/lib/components/VBadge/VBadge.css'
  // VBadge supplies a live status and a div wrapper. Reuse its native visual
  // styles with phrasing markup and the shared passive semantics.
  const props = defineProps<UiIndicatorViewProps>()
  const nativeColor = computed(() =>
    props.color === 'danger' ? 'error' : props.color,
  )
  useUiZView()
</script>

<template>
  <span
    v-if="placement || marker"
    class="v-badge v-badge--inline indicator"
    :class="{ 'v-badge--dot': marker?.kind === 'dot' }"
    data-ui-indicator
    :data-placement="placement"
  >
    <slot name="host" />
    <span
      v-if="marker"
      class="v-badge__badge indicator-mark"
      :style="
        nativeColor
          ? {
              '--indicator-bg': `rgb(var(--v-theme-${nativeColor}))`,
              '--indicator-fg': `rgb(var(--v-theme-on-${nativeColor}))`,
            }
          : undefined
      "
      :data-kind="marker.kind"
      aria-hidden="true"
    >
      <bdi
        v-if="marker.kind === 'count'"
        dir="ltr"
      >
        {{ marker.text }}
      </bdi>
    </span>
    <span
      v-if="label"
      :id="descriptionId"
      :hidden="Boolean(placement)"
      class="indicator-label"
    >
      {{ label }}
    </span>
  </span>
</template>

<style scoped>
  .indicator {
    --indicator-direction: 1;
    position: relative;
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
  }
  .indicator-label {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .indicator-mark {
    --indicator-inset: 0px;
    flex: none;
    pointer-events: none;
  }
  .indicator-mark[data-kind='dot'] {
    /* Move the dot into the corner far enough to meet a rounded host. */
    --indicator-inset: 12.5%;
  }
  .indicator[data-placement] > .indicator-mark {
    position: absolute;
    inset: auto;
    transform: translate(
      calc(var(--indicator-x) * var(--indicator-direction, 1)),
      var(--indicator-y)
    );
  }
  .indicator:dir(rtl) {
    --indicator-direction: -1;
  }
  .indicator[data-placement^='top-'] > .indicator-mark {
    inset-block-start: var(--indicator-inset);
    --indicator-y: -50%;
  }
  .indicator[data-placement^='bottom-'] > .indicator-mark {
    inset-block-end: var(--indicator-inset);
    --indicator-y: 50%;
  }
  .indicator[data-placement$='-start'] > .indicator-mark {
    inset-inline-start: var(--indicator-inset);
    --indicator-x: -50%;
  }
  .indicator[data-placement$='-end'] > .indicator-mark {
    inset-inline-end: var(--indicator-inset);
    --indicator-x: 50%;
  }
  .indicator-mark {
    box-sizing: border-box;
    background: var(--indicator-bg, rgb(var(--v-theme-surface-variant)));
    color: var(--indicator-fg, rgb(var(--v-theme-on-surface-variant)));
    line-height: 1;
    transition: none;
  }
  .indicator[data-placement] > .indicator-mark {
    box-shadow: 0 0 0 1px rgb(var(--v-theme-background));
  }
  @media (forced-colors: active) {
    .indicator-mark {
      background: Highlight;
      color: HighlightText;
    }
  }
</style>
