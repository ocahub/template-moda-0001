<script setup lang="ts">
// Perguntas frequentes (abre e fecha), com o convite para o WhatsApp ao lado.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="m-sec">
    <div class="m-wrap m-faq">
      <div>
        <TTitle class="m-h2" path="title" :value="p.title" />
        <RhText v-if="p.text || editing" tag="p" class="m-lead m-pre" path="text" :value="p.text" ph="Texto" ml />
        <RhWhatsappButton v-if="company.values.value.whatsapp && p.whatsapp" class="m-btn" source="perguntas">{{ company.text(p.whatsapp) }}</RhWhatsappButton>
      </div>
      <div class="m-acc">
        <details v-for="(it, i) in p.items" :key="i" :open="editing || i === 0">
          <summary><RhText :path="`items.${i}.q`" :value="it.q" ph="Pergunta" /></summary>
          <RhText tag="p" class="m-pre" :path="`items.${i}.a`" :value="it.a" ph="Resposta" ml />
        </details>
      </div>
    </div>
  </section>
</template>
