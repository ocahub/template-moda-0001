<script setup lang="ts">
// Banner principal: a marca gigante e, na frente dela, a pessoa recortada (PNG ou WebP sem
// fundo). Em volta, a chamada com os botões e uma nota no canto. A palavra sempre cabe na
// largura: o tamanho da letra sai da largura estimada das letras. Marca de duas palavras abre
// um vão e a pessoa fica nele, para o nome continuar legível.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const word = computed(() => company.text(p.value.word))
const WIDE: Record<string, number> = { I: 0.25, J: 0.5, L: 0.5, T: 0.55, E: 0.55, F: 0.52, S: 0.59, M: 0.83, W: 0.9, O: 0.74, C: 0.7, G: 0.74, Q: 0.74 }
const width = (s: string) => [...s.toUpperCase()].reduce((n, c) => n + (WIDE[c] ?? 0.62), 0)
const parts = computed(() => word.value.trim().split(/\s+/).filter(Boolean))
const split = computed(() => parts.value.length === 2)
const style = computed(() => {
  const gap = split.value ? 11 : 0
  const total = split.value ? width(parts.value[0]!) + width(parts.value[1]!) : Math.max(2.4, width(word.value))
  const size = Math.min(32, (90 - gap) / total)
  const shift = split.value ? (width(parts.value[0]!) - width(parts.value[1]!)) * size / 2 : 0
  return { '--word': `${size.toFixed(2)}cqw`, '--gap': `${gap}cqw`, '--shift': `${shift.toFixed(2)}cqw` }
})
// A foto do banner é a maior pintura da página: o navegador já a pede junto com o HTML.
useHead({ link: computed(() => (p.value.image ? [{ rel: 'preload', as: 'image' as const, href: p.value.image, fetchpriority: 'high' as const }] : [])) })
</script>

<template>
  <section class="m-hero" :class="{ 'm-hero--gray': p.tone === 'pb' }">
    <div class="m-hero__stage" :style="style">
      <RhText v-if="editing" tag="p" class="m-hero__word" path="word" :value="p.word" ph="MARCA" />
      <p v-else class="m-hero__word" aria-hidden="true"><template v-if="split"><span v-for="(w, i) in parts" :key="i">{{ w }}</span></template><template v-else>{{ word }}</template></p>
      <div v-if="p.image" class="m-hero__model">
        <img :src="p.image" :alt="p.imageAlt || ''" fetchpriority="high" width="640" height="1400">
      </div>
      <div class="m-hero__copy">
        <TTitle tag="h1" class="m-spaced m-pre" path="title" :value="p.title" />
        <RhText v-if="p.text || editing" tag="p" class="m-hero__text m-pre" path="text" :value="p.text" ph="Texto (opcional)" ml />
      </div>
      <div v-if="p.button || p.button2 || editing" class="m-hero__actions">
        <TButton v-if="p.button || editing" class="m-btn" :link="p.link" source="banner"><RhText path="button" :value="p.button" ph="Botão" /></TButton>
        <TButton v-if="p.button2 || editing" class="m-link" :link="p.link2" source="banner"><RhText path="button2" :value="p.button2" ph="Link" /></TButton>
      </div>
      <RhText v-if="p.note || editing" tag="p" class="m-hero__note m-spaced m-pre" path="note" :value="p.note" ph="Nova coleção" ml />
    </div>
  </section>
</template>
