<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)
useHead({ title: notFound.value ? 'Página não encontrada' : 'Site indisponível' })
</script>

<template>
  <NuxtLayout>
    <section class="m-wrap m-error">
      <p class="m-error__code">{{ error.statusCode }}</p>
      <h1 class="m-h2">{{ notFound ? 'Não encontramos esta página' : 'O site está indisponível no momento' }}</h1>
      <p>{{ notFound ? 'O endereço pode ter mudado. Que tal ver os produtos?' : 'Tente de novo em alguns instantes.' }}</p>
      <button type="button" class="m-btn" @click="clearError({ redirect: '/loja' })">Ver os produtos</button>
    </section>
  </NuxtLayout>
</template>
