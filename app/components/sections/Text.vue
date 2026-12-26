<script setup lang="ts">
// Texto corrido numa coluna de leitura (sobre, trocas e devoluções, políticas).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="m-sec">
    <div class="m-wrap m-text">
      <TTitle v-if="p.title || editing" class="m-h2" path="title" :value="p.title" />
      <RhText tag="div" class="m-pre" path="body" :value="p.body" ph="Texto" ml />
    </div>
  </section>
</template>
