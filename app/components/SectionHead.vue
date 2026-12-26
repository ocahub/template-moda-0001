<script setup lang="ts">
// Título da vitrine à esquerda e, à direita, o link sublinhado "ver tudo" (opcional).
defineProps<{ p: Record<string, any>, tag?: string }>()
const { editing } = useRhSite()
</script>

<template>
  <div class="m-head">
    <div>
      <TTitle :tag="tag || 'h2'" class="m-h2" path="title" :value="p.title" />
      <RhText v-if="p.subtitle || (editing && 'subtitle' in p)" tag="p" class="m-lead m-pre" path="subtitle" :value="p.subtitle" ph="Texto (opcional)" ml />
    </div>
    <slot>
      <TButton v-if="p.more && (p.moreLink || editing)" class="m-link" :link="p.moreLink"><RhText path="more" :value="p.more" ph="Ver tudo" /></TButton>
      <span v-else-if="editing && 'more' in p" class="m-link"><RhText path="more" :value="p.more" ph="Link ver tudo (opcional)" /></span>
    </slot>
  </div>
</template>
