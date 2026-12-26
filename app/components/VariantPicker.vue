<script setup lang="ts">
// Cor em bolinhas e tamanho em botões. v-model é o SKU escolhido. Combinação sem estoque
// aparece riscada, mas continua clicável: leva ao SKU mais próximo com aquele valor.
interface Sku { id: string, variant: Record<string, string>, available: boolean }
interface Axis { code: string, name: string, unit: string | null, values: string[] }
const props = defineProps<{ axes: Axis[], skus: Sku[] }>()
const model = defineModel<any>({ default: null })
const { withUnit } = useRhFormat()
const chosen = computed<Record<string, string>>(() => model.value?.variant ?? {})
const matches = (s: Sku, w: Record<string, string>) => Object.entries(w).every(([k, v]) => s.variant[k] === v)
const available = (axis: string, value: string) => props.skus.some(s => s.available && matches(s, { ...chosen.value, [axis]: value }))
const isColor = (a: Axis) => /^cor(es)?$|color/i.test(a.code) || /^cor(es)?$/i.test(a.name)
function pick(axis: string, value: string) {
  const wanted = { ...chosen.value, [axis]: value }
  const same = props.skus.filter(s => s.variant[axis] === value)
  model.value = same.find(s => matches(s, wanted) && s.available) ?? same.find(s => matches(s, wanted)) ?? same.find(s => s.available) ?? same[0] ?? model.value
}
</script>

<template>
  <div v-if="axes.length" class="m-variants">
    <fieldset v-for="axis in axes" :key="axis.code">
      <legend><b>{{ axis.name }}:</b> {{ chosen[axis.code] ? withUnit(chosen[axis.code]!, axis.unit) : 'escolha' }}</legend>
      <div class="m-options" role="radiogroup" :aria-label="axis.name">
        <button
          v-for="value in axis.values" :key="value" type="button" role="radio" :aria-checked="chosen[axis.code] === value"
          :class="[isColor(axis) && colorSwatch(value) ? 'm-dot' : 'm-size', { 'm-off': !available(axis.code, value) }]"
          :aria-label="withUnit(value, axis.unit)" :title="value" @click="pick(axis.code, value)"
        >
          <i v-if="isColor(axis) && colorSwatch(value)" :style="{ background: colorSwatch(value)! }" />
          <template v-else>{{ withUnit(value, axis.unit) }}</template>
        </button>
      </div>
    </fieldset>
  </div>
</template>
