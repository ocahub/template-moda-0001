<script setup lang="ts">
// Página do produto (global): os textos valem para todos os produtos e aparecem nas abas da
// página do produto (app/pages/produto/[slug].vue). Aqui, só o aviso para o editor.
defineProps<{ section: { id: string, props: Record<string, any> } }>()
</script>

<template>
  <p class="m-empty">Os textos desta seção aparecem na página de cada produto.</p>
</template>
