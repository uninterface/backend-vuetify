<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import {
    useUiNativeTabList,
    type UiTabsViewProps,
  } from '@uninterface/uninterface/backend'
  import { VTabs, VTab } from 'vuetify/components/VTabs'
  import CommandButton from './UiButton.vue'
  import CommandMenu from './UiMenu.vue'
  import { useControlSize } from './controlSize'
  import CloseIcon from './icons/close.vue'
  import MoreIcon from './icons/more.vue'
  import { VBtn } from 'vuetify/components/VBtn'
  import { VField } from 'vuetify/components/VField'
  import { VInput } from 'vuetify/components/VInput'
  import { ref } from 'vue'
  const pickerSize = useControlSize('UiSelect')
  const pickerFocused = ref(false)
  function focusPicker() {
    pickerFocused.value = true
    props.observeFocus?.(current.value?.key)
  }
  const props = defineProps<UiTabsViewProps>()
  const emit = defineEmits<{ select: [key: string] }>()
  const {
    picker,
    focusTab,
    blur,
    current,
    choose,
    actions,
    menu,
    menuOpen,
    menuView,
    pickerActions,
    hasMenu,
    activateCommand,
    closeButton,
    closeLayer,
    closable,
    close,
    root,
    keydown,
    focusin,
  } = useUiNativeTabList(props, (key) => emit('select', key), {
    nativeAttributes: true,
  })
  import { VLocaleProvider } from 'vuetify/components/VLocaleProvider'
  import { useNativeDirection } from './nativeDirection'
  const direction = useNativeDirection(() => root.value)
  defineExpose({ focusTab })
</script>
<template>
  <div
    ref="root"
    class="vuetify-tabs"
    @keydown.capture="keydown"
    @focusin="focusin"
    :class="{ 'vuetify-tabs-with-actions': pickerActions }"
    @focusout="blur"
  >
    <!-- Retain the browser picker inside the same field used by VSelect. -->
    <VLocaleProvider
      v-if="pickerId"
      :rtl="direction === 'rtl'"
    >
      <VInput
        :density="pickerSize"
        hide-details
      >
        <VField
          class="vuetify-tab-field"
          :id="pickerId"
          single-line
          active
          :focused="pickerFocused"
          :disabled="items.every((item) => item.disabled)"
          append-inner-icon="$dropdown"
        >
          <template #default="{ props: field }">
            <select
              :class="field.class"
              @blur="pickerFocused = false"
              @click.stop
              ref="picker"
              :id="pickerId"
              class="vuetify-tab-picker vuetify-control-focus"
              :aria-label="label"
              :title="current?.text"
              :aria-controls="current?.panelId"
              :value="current?.key"
              :disabled="items.every((item) => item.disabled)"
              @focus="focusPicker"
              @change="choose"
            >
              <option
                v-for="item in items"
                :key="item.key"
                :value="item.key"
                :disabled="item.disabled"
                :selected="item.selected"
              >
                {{ item.text }}
              </option>
            </select>
          </template>
        </VField>
      </VInput>
    </VLocaleProvider>
    <VLocaleProvider
      v-else
      :rtl="direction === 'rtl'"
    >
      <VTabs
        :model-value="items.find((item) => item.selected)?.key"
        :direction="orientation"
        :mandatory="false"
        :aria-label="label"
        :aria-orientation="orientation"
        @update:model-value="
          typeof $event === 'string' && emit('select', $event)
        "
      >
        <!-- VTabs does not emit the current key on reactivation. Core uses
             that intent to cancel a pending workspace selection. -->
        <VTab
          v-for="item in items"
          :key="item.key"
          :data-closable="item.closeLabel ? true : undefined"
          v-bind="item.attributes"
          :id="item.tabId"
          :value="item.key"
          :disabled="item.disabled"
          :aria-controls="item.panelId"
          @click="item.selected && !item.disabled && emit('select', item.key)"
        >
          <slot :item="item" />
        </VTab>
      </VTabs>
    </VLocaleProvider>
    <div
      v-if="closable.length"
      ref="closeLayer"
      class="vuetify-tab-buttons"
      data-ui-tab-viewport=".v-slide-group__container"
    >
      <div
        v-for="item in closable"
        :key="item.opening ?? item.key"
      >
        <VBtn
          type="button"
          variant="text"
          size="x-small"
          icon
          v-bind="closeButton(item.key)"
        >
          <CloseIcon
            width="1.125rem"
            height="1.125rem"
            aria-hidden="true"
          />
        </VBtn>
      </div>
    </div>
    <div
      v-if="pickerActions || hasMenu"
      ref="actions"
      class="vuetify-tab-commands"
    >
      <CommandButton
        v-if="pickerId && current?.closeLabel"
        :key="current.opening ?? current.key"
        type="button"
        variant="icon"
        :loading="false"
        loading-label=""
        :aria-label="current.closeLabel"
        :aria-disabled="current.closing"
        @click="close(current.key)"
      >
        <template #icon>
          <CloseIcon
            width="1.25em"
            height="1.25em"
          />
        </template>
      </CommandButton>
      <CommandMenu
        ref="menuView"
        v-if="hasMenu"
        :binding="menu"
        @open="menuOpen = true"
        @close="menuOpen = false"
        @activate="activateCommand"
      >
        <template
          v-if="pickerId"
          #host="{ buttonTrigger }"
        >
          <CommandButton
            v-bind="buttonTrigger"
            type="button"
            variant="icon"
            :loading="false"
            loading-label=""
            :aria-label="actionsLabel"
          >
            <template #icon>
              <MoreIcon
                width="1.25em"
                height="1.25em"
              />
            </template>
          </CommandButton>
        </template>
        <template #entry="{ entry }">{{ entry.label }}</template>
      </CommandMenu>
    </div>
  </div>
</template>
