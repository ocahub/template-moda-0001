<script setup lang="ts">
// Faixa preta com até 4 linhas da loja: foto pequena, nome, frase e link.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section class="m-lines" aria-label="Linhas da loja">
    <div class="m-wrap m-lines__row" :style="{ '--cols': Math.min(p.items?.length || 1, 4) }">
      <TButton v-for="(it, i) in p.items" :key="i" class="m-line" :link="it.link || '/loja'">
        <img v-if="it.image" :src="it.image" alt="" loading="lazy" width="184" height="246" :style="{ objectPosition: it.focus || 'center' }">
        <span>
          <RhText tag="b" :path="`items.${i}.title`" :value="it.title" ph="Linha" />
          <RhText tag="span" class="m-line__text m-pre" :path="`items.${i}.text`" :value="it.text" ph="Frase curta" ml />
          <span class="m-line__go"><u><RhText :path="`items.${i}.button`" :value="it.button" ph="Ver" /></u> →</span>
        </span>
      </TButton>
    </div>
  </section>
</template>
