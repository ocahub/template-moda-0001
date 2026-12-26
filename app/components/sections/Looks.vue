<script setup lang="ts">
// Editorial: fotos altas lado a lado (rolam no celular), cada uma com um rótulo e um link.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="m-sec">
    <div class="m-wrap">
      <SectionHead v-if="p.title" :p="p" />
      <div class="m-looks" :style="{ '--cols': Math.min(p.items?.length || 1, 4) }">
        <TButton v-for="(it, i) in p.items" :key="i" class="m-look" :link="it.link || '/loja'">
          <img v-if="it.image" :src="it.image" :alt="it.imageAlt || ''" loading="lazy" width="600" height="800" :style="{ objectPosition: it.focus || 'center' }">
          <span>{{ company.text(it.title) }} <i aria-hidden="true">→</i></span>
        </TButton>
      </div>
    </div>
  </section>
</template>
