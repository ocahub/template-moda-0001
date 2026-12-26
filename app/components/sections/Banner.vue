<script setup lang="ts">
// Banner de foto inteira: o texto de um lado, a pessoa do outro.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="m-banner" :class="[`m-banner--${p.tone || 'claro'}`, `m-banner--${p.side || 'esquerda'}`]">
    <img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" loading="lazy" :style="{ objectPosition: p.focus || 'center' }">
    <div class="m-wrap">
      <div class="m-banner__copy">
        <RhText v-if="p.eyebrow || editing" tag="p" class="m-spaced" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
        <TTitle class="m-banner__title m-pre" path="title" :value="p.title" />
        <RhText v-if="p.text || editing" tag="p" class="m-banner__text m-pre" path="text" :value="p.text" ph="Texto" ml />
        <TButton v-if="p.button || editing" class="m-btn" :link="p.link" source="faixa"><RhText path="button" :value="p.button" ph="Botão" /></TButton>
      </div>
    </div>
  </section>
</template>
