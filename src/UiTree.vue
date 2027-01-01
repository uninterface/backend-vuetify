<script setup lang="ts" generic="T">
  import { uiNativeAttributes } from '@uninterface/uninterface/backend'
  import {
    useUiTreeView,
    useUiZView,
    type UiTreeViewBinding,
    type UiTreeViewSlots,
    type UiTreeViewNode,
  } from '@uninterface/uninterface/backend'
  import { VRadio } from 'vuetify/components/VRadio'
  import { VCheckboxBtn } from 'vuetify/components/VCheckbox'
  import { VListItemAction } from 'vuetify/components/VList'
  import { VTreeview } from 'vuetify/components/VTreeview'
  import { computed } from 'vue'
  import { useControlSize } from './controlSize'
  defineOptions({ inheritAttrs: false })
  const props = defineProps<{ binding: UiTreeViewBinding<T> }>()
  defineSlots<UiTreeViewSlots<T>>()
  const density = useControlSize('UiTree')
  const {
    root,
    uid,
    attributes,
    focus,
    focusIn,
    focusOut,
    click,
    check,
    keyOf,
    keydown,
    statusId,
    feedback,
  } = useUiTreeView(() => props.binding)
  defineExpose({ focus })
  useUiZView()
  interface Entry {
    value: string
    title: string
    node: UiTreeViewNode<T>
    props: { disabled: boolean; class?: string }
    children?: Entry[]
  }
  function convert(nodes: readonly UiTreeViewNode<T>[]): Entry[] {
    return nodes.map((node) => ({
      value: node.context.key,
      title: node.context.label,
      node,
      props: {
        disabled: node.context.disabled,
        // VTreeview disables disclosure along with selection on disabled rows.
        class:
          props.binding.readonly || !node.context.selectable
            ? 'vuetify-tree-selection-locked'
            : undefined,
      },
      children: node.context.expandable ? convert(node.children) : undefined,
    }))
  }
  const items = computed(() => convert(props.binding.nodes))
  const selection = computed(() => {
    const checked: string[] = []
    const mixed: string[] = []
    function walk(nodes: readonly UiTreeViewNode<T>[]) {
      for (const node of nodes) {
        if (node.context.selected) checked.push(node.context.key)
        if (node.context.indeterminate) mixed.push(node.context.key)
        walk(node.children)
      }
    }
    walk(props.binding.nodes)
    return { checked, mixed }
  })
  type SelectStrategy = Extract<
    InstanceType<typeof VTreeview>['$props']['selectStrategy'],
    { select: unknown }
  >
  // Supply mixed rows through Vuetify's strategy hook so it keeps rendering
  // native checkboxes. The shared tree, including its lazy data, owns cascades.
  const strategy: SelectStrategy = {
    in(keys) {
      const states = new Map<unknown, 'on' | 'off' | 'indeterminate'>()
      for (const key of keys ?? []) states.set(key, 'on')
      for (const key of selection.value.mixed) states.set(key, 'indeterminate')
      return states
    },
    select({ id, value, selected }) {
      return selected.set(id, value ? 'on' : 'off')
    },
    out(states) {
      const result: unknown[] = []
      for (const [key, state] of states) if (state === 'on') result.push(key)
      return result
    },
  }
  function open(keys: readonly unknown[]) {
    for (const node of props.binding.visible)
      if (node.context.expandable)
        props.binding.toggle(node.context.key, keys.includes(node.context.key))
  }
  function checkNativeInput(event: Event) {
    const input = event.target
    if (
      !(input instanceof HTMLInputElement) ||
      !input.matches(
        '.v-treeview-item > .v-list-item__prepend .v-checkbox-btn input[type=checkbox]',
      )
    )
      return
    const key = keyOf(input)
    const context = props.binding.visible.find(
      (node) => node.context.key === key,
    )?.context
    if (!context) return
    // VCheckboxBtn clears its own mixed state on input. A shared cascade can
    // leave the row mixed, so apply the intent before its binary model changes.
    event.stopPropagation()
    input.checked = context.selected
    check(context.key)
  }
  function select(next: readonly unknown[]) {
    const { activate, choose, selection, visible } = props.binding
    const single = selection === 'single'
    const changed =
      visible.find(
        ({ context }) =>
          (single || context.selectable) &&
          !context.selected &&
          next.includes(context.key),
      ) ??
      visible.find(
        ({ context }) =>
          (single || context.selectable) &&
          context.selected &&
          !next.includes(context.key),
      )
    if (changed) (single ? activate : choose)(changed.context.key)
  }
  function activateBranchLabel(
    event: MouseEvent,
    context: UiTreeViewNode<T>['context'],
  ) {
    const { selection, activate } = props.binding
    if (selection !== 'multiple' || !context.expandable || context.selectable)
      return
    // Vuetify routes group clicks to selection in this mode.
    event.stopPropagation()
    activate(context.key)
  }
</script>
<template>
  <div
    ref="root"
    class="vuetify-tree"
    @focusin="focusIn"
    @focusout="focusOut"
    @keydown.capture="keydown"
    @click.capture="click"
    @input.capture="checkNativeInput"
  >
    <div
      v-if="binding.empty"
      class="vuetify-tree-empty"
    >
      <slot name="empty" />
    </div>
    <div
      v-for="status in feedback"
      :key="status.key ?? ''"
      class="vuetify-tree-status"
    >
      <slot
        name="feedback"
        :id="statusId(status.key)"
        :status="status"
      />
    </div>
    <VTreeview
      v-bind="{
        ...uiNativeAttributes($attrs, 'root'),
        ...attributes,
        ...(density ? { density } : {}),
      }"
      :items="items"
      :opened="[...binding.expandedKeys]"
      :selected="binding.selection === 'multiple' ? selection.checked : []"
      :selectable="binding.selection === 'multiple'"
      :activated="binding.selection === 'single' ? selection.checked : []"
      :activatable="binding.selection === 'single'"
      active-strategy="single-independent"
      :disabled="binding.disabled"
      :select-strategy="strategy"
      :open-on-click="false"
      hide-no-data
      @update:opened="open"
      @update:selected="binding.selection === 'multiple' && select($event)"
      @update:activated="binding.selection === 'single' && select($event)"
    >
      <template
        v-if="binding.selection === 'single' || $slots.icon"
        #prepend="{ item }"
      >
        <VListItemAction
          v-if="binding.selection === 'single'"
          start
          @mousedown.prevent
          @click.stop
        >
          <VRadio
            v-if="binding.singleSelectionIndicator === 'radio'"
            data-ui-tree-check
            :density="density"
            :model-value="item.node.context.selected"
            :disabled="
              !item.node.context.selectable ||
              binding.readonly ||
              item.node.context.disabled
            "
            aria-hidden="true"
            tabindex="-1"
            @update:model-value="check(item.node.context.key)"
          />
          <VCheckboxBtn
            v-else
            :density="density"
            :model-value="item.node.context.selected"
            :disabled="
              !item.node.context.selectable ||
              binding.readonly ||
              item.node.context.disabled
            "
            aria-hidden="true"
            tabindex="-1"
          />
        </VListItemAction>
        <span
          v-if="$slots.icon"
          aria-hidden="true"
          class="vuetify-tree-icon"
        >
          <slot
            name="icon"
            :item="item.node.item"
            :context="item.node.context"
          />
        </span>
      </template>
      <template #title="{ item }">
        <span
          :data-ui-tree-key="item.node.context.key"
          class="vuetify-tree-content"
        >
          <span
            class="vuetify-tree-label"
            @click="activateBranchLabel($event, item.node.context)"
          >
            <slot
              :item="item.node.item"
              :context="item.node.context"
            >
              {{ item.node.context.label }}
            </slot>
          </span>
          <slot
            v-if="item.node.loading"
            name="loading"
            :id="statusId(item.node.context.key)"
          />
        </span>
      </template>
      <template
        v-if="$slots.description"
        #subtitle="{ item }"
      >
        <slot
          name="description"
          :item="item.node.item"
          :context="item.node.context"
        />
      </template>
      <template
        v-if="$slots.end || $slots.actions"
        #append="{ item }"
      >
        <span
          v-if="$slots.end"
          :id="uid + '-end-' + encodeURIComponent(item.node.context.key)"
          class="vuetify-tree-end ms-2"
        >
          <slot
            name="end"
            :item="item.node.item"
            :context="item.node.context"
          />
        </span>
        <slot
          name="actions"
          :item="item.node.item"
          :context="item.node.context"
        />
      </template>
    </VTreeview>
  </div>
</template>
