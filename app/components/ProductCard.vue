<script setup lang="ts">
// Cartão de produto: foto vertical grande, nome e preço "de/por". O cartão inteiro leva ao
// produto (moda quase sempre tem tamanho e cor para escolher).
const props = defineProps<{ pick: ShopPick, flag?: string, eager?: boolean }>()
const fmt = useRhFormat()
const links = useRhLinks()
const p = computed(() => props.pick.product)
const range = computed(() => p.value.priceTo > p.value.priceFrom)
</script>

<template>
  <NuxtLink class="m-card" :to="links.product(p.slug)">
    <span class="m-card__pic">
      <img
        v-if="shopImage(p)" :src="shopImage(p)" :srcset="shopSrcset(p)" sizes="(min-width: 1100px) 296px, (min-width: 821px) 33vw, calc(50vw - 26px)"
        :alt="p.image?.alt || p.name" :loading="eager ? undefined : 'lazy'" width="600" height="800"
      >
      <span v-if="pick.off || flag" class="m-card__flags">
        <span v-if="pick.off" class="m-flag m-flag--off">-{{ pick.off }}%</span>
        <span v-if="flag" class="m-flag">{{ flag }}</span>
      </span>
    </span>
    <span class="m-card__name">{{ p.name }}</span>
    <span class="m-card__price">
      <s v-if="pick.oldPrice">{{ fmt.price(pick.oldPrice, p.currency) }}</s>
      <small v-if="range">a partir de</small>
      <b>{{ fmt.price(p.priceFrom, p.currency) }}</b>
    </span>
  </NuxtLink>
</template>
