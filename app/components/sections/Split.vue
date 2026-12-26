<script setup lang="ts">
// Foto de um lado, texto do outro, com até 4 números (desde, lojas, produção).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="m-split" :class="[`m-split--${p.side || 'direita'}`, `m-split--${p.tone || 'cinza'}`]">
    <div class="m-split__pic"><img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" loading="lazy" width="900" height="1000" :style="{ objectPosition: p.focus || 'center' }"></div>
    <div class="m-split__copy">
      <RhText v-if="p.eyebrow || editing" tag="p" class="m-spaced" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
      <TTitle class="m-split__title m-pre" path="title" :value="p.title" />
      <RhText v-if="p.text || editing" tag="p" class="m-split__text m-pre" path="text" :value="p.text" ph="Texto" ml />
      <dl v-if="p.stats?.length" class="m-stats">
        <div v-for="(s, i) in p.stats" :key="i">
          <RhText tag="dt" :path="`stats.${i}.value`" :value="s.value" ph="0" />
          <RhText tag="dd" :path="`stats.${i}.label`" :value="s.label" ph="Detalhe" />
        </div>
      </dl>
      <TButton v-if="p.button || editing" class="m-btn" :link="p.link" :message="p.message" source="faixa"><RhText path="button" :value="p.button" ph="Botão" /></TButton>
    </div>
  </section>
</template>
