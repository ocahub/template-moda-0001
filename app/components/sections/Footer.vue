<script setup lang="ts">
// Rodapé preto: a marca em letra grande, o texto, até 3 colunas de links, o atendimento (dos
// Contatos do site), pagamentos, a linha final com as preferências de cookies e o WhatsApp.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const store = useRhStore()
const company = useRhCompany()
const { global, editing } = useRhSite()
const name = computed(() => company.text(global('header')?.props.logo) || store.value?.name || '')
const v = computed(() => company.values.value)
const insta = company.instagramUrl
const cols = computed(() => [1, 2].map(n => ({ key: `col${n}`, title: p.value[`col${n}Title`], links: templateLines(p.value[`col${n}Links`]) })))
const pays = computed(() => (p.value.payments ?? '').split(',').map((s: string) => s.trim()).filter(Boolean))
</script>

<template>
  <footer class="m-footer">
    <div class="m-wrap m-footer__cols">
      <div>
        <RhText tag="p" class="m-footer__about m-pre" path="about" :value="p.about" ph="Sobre a loja" ml />
        <a v-if="insta" class="m-link" :href="insta" target="_blank" rel="noopener">Instagram</a>
      </div>
      <nav v-for="c in cols" :key="c.key" :aria-label="c.title || 'Links'">
        <RhText tag="p" class="m-footer__h" :path="`${c.key}Title`" :value="c.title" ph="Título da coluna" />
        <ul v-if="!editing"><li v-for="l in c.links" :key="l.label"><TButton :link="l.link || '/loja'" source="rodape">{{ company.text(l.label) }}</TButton></li></ul>
        <RhText v-else tag="p" class="m-pre" :path="`${c.key}Links`" :value="p[`${c.key}Links`]" ph="Um link por linha: Texto | /endereco" ml />
      </nav>
      <div>
        <RhText tag="p" class="m-footer__h" path="contactTitle" :value="p.contactTitle" ph="Atendimento" />
        <ul>
          <li v-if="v.whatsapp"><RhWhatsappButton source="rodape">WhatsApp {{ v.whatsapp }}</RhWhatsappButton></li>
          <li v-if="v.telefone && v.telefone !== v.whatsapp">{{ v.telefone }}</li>
          <li v-if="v.email"><a :href="`mailto:${v.email}`">{{ v.email }}</a></li>
          <li v-if="v.endereco">{{ v.endereco }}</li>
          <li v-if="p.hours || editing"><RhText path="hours" :value="p.hours" ph="Horário (opcional)" /></li>
        </ul>
        <p v-if="pays.length" class="m-pay"><span v-for="x in pays" :key="x">{{ x }}</span></p>
      </div>
    </div>
    <div class="m-wrap m-footer__word" :data-word="name" aria-hidden="true" />
    <div class="m-wrap m-legal">
      <span>© {{ new Date().getFullYear() }} {{ name }}<template v-if="p.note"> · {{ company.text(p.note) }}</template></span>
      <RhCookiePreferences />
    </div>
    <RhWhatsappButton v-if="p.floating !== 'nao' && v.whatsapp && !editing" class="m-wa" source="flutuante" :message="company.text(p.floatingMessage)" aria-label="Fale no WhatsApp"><WhatsIcon /></RhWhatsappButton>
  </footer>
</template>
