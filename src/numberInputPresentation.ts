import type { ComputedRef, InjectionKey } from 'vue'

export const numberInputVariantKey: InjectionKey<ComputedRef<unknown>> = Symbol(
  'Vuetify number input variant',
)
