<script setup lang="ts">
  import {
    uiAvatarImageProps,
    useUiZView,
    type UiAvatarViewProps,
  } from '@uninterface/uninterface/backend'
  import { VAvatar } from 'vuetify/components/VAvatar'
  import { VIcon } from 'vuetify/components/VIcon'
  defineProps<UiAvatarViewProps>()
  useUiZView()

  const sizeOffsets = {
    '-2': '-16px',
    '-1': '-8px',
    '0': '0px',
    '1': '8px',
    '2': '16px',
  } as const
  const accountIcon =
    'M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8m0 10c4 0 8 2 8 4v2H4v-2c0-2 4-4 8-4Z'
</script>

<template>
  <span
    class="vuetify-avatar"
    :style="size ? { width: size, height: size } : undefined"
  >
    <VAvatar
      class="vuetify-avatar-surface"
      :size="size ? '100%' : `calc(3.25em + ${sizeOffsets[sizeStep]})`"
      :rounded="shape === 'circle' ? 'circle' : 0"
      color="surface-variant"
    >
      <img
        v-if="image"
        :key="image.key"
        v-show="image.visible"
        class="vuetify-avatar-image"
        v-bind="uiAvatarImageProps(image)"
        :style="{ objectFit: fit }"
        alt=""
      />
      <span
        v-if="!image?.visible"
        class="vuetify-avatar-fallback"
        aria-hidden="true"
      >
        <slot name="fallback">
          <VIcon
            :icon="accountIcon"
            class="vuetify-avatar-glyph"
          />
        </slot>
      </span>
    </VAvatar>
  </span>
</template>

<style scoped>
  .vuetify-avatar {
    display: inline-flex;
    flex: none;
    vertical-align: middle;
  }
  .vuetify-avatar-surface {
    position: relative;
    flex: none;
    overflow: hidden;
  }
  .vuetify-avatar-surface {
    transition: none;
  }
  .vuetify-avatar-image,
  .vuetify-avatar-fallback {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .vuetify-avatar-fallback {
    display: grid;
    place-items: center;
    line-height: 1;
  }

  .vuetify-avatar-glyph {
    width: 1em;
    height: 1em;
  }
</style>
