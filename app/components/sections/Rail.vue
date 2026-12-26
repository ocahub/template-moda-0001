<script setup lang="ts">
// Vitrine de produtos escolhidos, em carrossel ou em grade, com um selo opcional.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const { editing } = useRhSite()
const { items, el, loading } = useShopProducts()
const picks = computed(() => shopPicks(items.value, p.value.products, p.value.count))
</script>

<template>
  <section v-if="picks.length || loading || editing" :id="p.anchor || undefined" ref="el" class="m-sec" :class="{ 'm-sec--stage': p.tone === 'cinza' }">
    <div class="m-wrap">
      <SectionHead :p="p" />
      <ProductRail :picks="picks" :loading="loading" :flag="company.text(p.flag)" :layout="p.layout" />
    </div>
  </section>
</template>
