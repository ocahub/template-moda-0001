<script setup lang="ts">
// A marca: o logotipo (imagem) ou o nome em letra de título.
defineProps<{ name: string, logo?: string }>()
</script>

<template>
  <span class="m-brand">
    <img v-if="logo" class="m-brand__img" :src="logo" :alt="name">
    <span v-else class="m-brand__name">{{ name }}</span>
  </span>
</template>
