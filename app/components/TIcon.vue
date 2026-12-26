<script setup lang="ts">
// Ícones de traço fino das faixas de benefícios (a lista de nomes está no template.json).
defineProps<{ name: string }>()
</script>

<template>
  <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="name === 'fabrica'"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" /></template>
    <template v-else-if="name === 'caminhao'"><path d="M1 6h13v10H1zM14 10h4l3 3v3h-7" /><circle cx="5.5" cy="18" r="2" /><circle cx="17.5" cy="18" r="2" /></template>
    <template v-else-if="name === 'pix'"><path d="m12 3 3 3-3 3-3-3zM6 9l3 3-3 3-3-3zM18 9l3 3-3 3-3-3zM12 15l3 3-3 3-3-3z" /></template>
    <template v-else-if="name === 'cartao'"><rect x="2" y="5" width="20" height="14" rx="1.5" /><path d="M2 10h20M6 15h4" /></template>
    <template v-else-if="name === 'local'"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.5" /></template>
    <template v-else-if="name === 'cadeado'"><rect x="4.5" y="10" width="15" height="11" rx="1.5" /><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14.5v2.5" /></template>
    <template v-else-if="name === 'troca'"><path d="M4 7h13l-3-3M20 17H7l3 3" /></template>
    <template v-else-if="name === 'selo'"><path d="m12 2.5 2.3 1.8 2.9-.3 1.1 2.7 2.7 1.1-.3 2.9 1.8 2.3-1.8 2.3.3 2.9-2.7 1.1-1.1 2.7-2.9-.3L12 23.500l-2.300-1.800-2.900.3-1.100-2.700L3 18.200l.3-2.900L1.500 13l1.800-2.300L3 7.800l2.700-1.100L6.800 4l2.900.3z" transform="translate(0 -1)" /><path d="m8.500 12 2.500 2.500 4.500-5" /></template>
    <template v-else-if="name === 'fio'"><circle cx="11" cy="11" r="8" /><path d="M4.500 7.500c4 .5 9 4 11 10M3.200 12c3 .3 6.500 2.500 8 6.800M8 3.600c4 1.200 8.500 5 10.500 9.600M19 11c0 6 1 9.500 3 10" /></template>
    <template v-else-if="name === 'regua'"><path d="M2 15 15 2l7 7L9 22zM6 11l2.500 2.500M9 8l1.500 1.500M12 5l2.500 2.500" /></template>
    <template v-else><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></template>
  </svg>
</template>
