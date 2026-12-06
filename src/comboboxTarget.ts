import { nextTick, type Directive } from 'vue'

// Vuetify 4.2.5 copies its combobox role to both VField and the input.
// Keep accessibility and popup state on the actual focusable target only.
// Revisit this adapter workaround when upgrading the pinned toolkit.
function repairCombobox(root: HTMLElement) {
  const input = root.querySelector<HTMLInputElement>('input[role="combobox"]')
  if (!input) return
  input.setAttribute('aria-haspopup', 'listbox')
  for (const wrapper of root.querySelectorAll<HTMLElement>('.v-field')) {
    for (const attribute of [
      'role',
      'aria-haspopup',
      'aria-expanded',
      'aria-controls',
      'aria-owns',
    ])
      wrapper.removeAttribute(attribute)
  }
}
export const vComboboxTarget: Directive<HTMLElement> = {
  mounted(root) {
    void nextTick(() => repairCombobox(root))
  },
  updated(root) {
    void nextTick(() => repairCombobox(root))
  },
}
