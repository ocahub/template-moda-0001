<script setup lang="ts">
// As lojas físicas: nome, endereço, telefone e o link do mapa (montado do endereço).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const map = (it: Record<string, string>) => it.map || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${it.address} ${it.city}`)}`
</script>

<template>
  <section :id="p.anchor || undefined" class="m-sec m-sec--stage">
    <div class="m-wrap">
      <SectionHead :p="p" />
      <ul class="m-stores">
        <li v-for="(it, i) in p.items" :key="i">
          <RhText tag="b" :path="`items.${i}.name`" :value="it.name" ph="Loja" />
          <RhText tag="p" class="m-pre" :path="`items.${i}.address`" :value="it.address" ph="Endereço" ml />
          <RhText tag="p" :path="`items.${i}.city`" :value="it.city" ph="Cidade" />
          <RhText v-if="it.phone || editing" tag="p" :path="`items.${i}.phone`" :value="it.phone" ph="Telefone" />
          <a class="m-link" :href="map(it)" target="_blank" rel="noopener" :aria-label="`Ver ${it.name} no mapa`">Ver no mapa</a>
        </li>
      </ul>
    </div>
  </section>
</template>
