<script setup lang="ts">
// Faixa de benefícios: até 4 itens com ícone de traço, título e texto curto.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section class="m-perks" aria-label="Vantagens">
    <div class="m-wrap m-perks__row" :style="{ '--cols': Math.min(p.items?.length || 1, 4) }">
      <div v-for="(it, i) in p.items" :key="i" class="m-perk">
        <TIcon :name="it.icon" />
        <div>
          <RhText tag="b" :path="`items.${i}.title`" :value="it.title" ph="Título" />
          <RhText tag="span" :path="`items.${i}.text`" :value="it.text" ph="Texto" />
        </div>
      </div>
    </div>
  </section>
</template>
