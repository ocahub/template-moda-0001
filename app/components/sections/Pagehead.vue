<script setup lang="ts">
// Topo das páginas internas (coleções, sobre, atendimento), com foto opcional ao lado.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section class="m-pagehead" :class="{ 'm-pagehead--photo': p.image }">
    <div class="m-wrap">
      <nav class="m-crumbs" aria-label="Você está em"><NuxtLink to="/">Início</NuxtLink> / <span>{{ (p.title || '').replace(/\*/g, '') }}</span></nav>
      <TTitle tag="h1" class="m-pagehead__title" path="title" :value="p.title" />
      <RhText v-if="p.text || editing" tag="p" class="m-lead m-pre" path="text" :value="p.text" ph="Texto (opcional)" ml />
    </div>
    <img v-if="p.image" :src="p.image" alt="" fetchpriority="high" :style="{ objectPosition: p.focus || 'center' }">
  </section>
</template>
