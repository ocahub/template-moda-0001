<script setup lang="ts">
// Cabeçalho: a faixa preta (avisos à esquerda, links à direita), o menu, a marca no centro e
// busca, conta e carrinho. Na inicial, fica por cima do fundo do banner (sem linha).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const store = useRhStore()
const company = useRhCompany()
const { menu, editing } = useRhSite()
const logo = computed(() => p.value.logoImage || store.value?.logoUrl || '')
const name = computed(() => company.text(p.value.logo) || store.value?.name || '')
const notices = computed(() => (company.text(p.value.notices) || '').split('\n').map(l => l.trim()).filter(Boolean))
const topLinks = computed(() => templateLines(company.text(p.value.topLinks)))
const nav = computed(() => (p.value.menu?.length
  ? (p.value.menu as { label: string, link: string }[]).map(m => ({ label: company.text(m.label), link: m.link || '/loja' }))
  : menu.value.map(m => ({ label: m.title, link: m.slug }))))
const blog = useRhBlogInfo()
const route = useRoute()
const open = ref(false)
const searching = ref(false)
const box = ref<{ focus: () => void } | null>(null)
watch(() => route.fullPath, () => { open.value = false; searching.value = false })
async function search() {
  searching.value = !searching.value
  if (searching.value) { await nextTick(); box.value?.focus() }
}
// Os avisos trocam sozinhos, um por vez (sem movimento para quem pediu menos animação).
const cur = ref(0)
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  if (editing.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => { cur.value = (cur.value + 1) % Math.max(1, notices.value.length) }, 5000)
})
onBeforeUnmount(() => clearInterval(timer))
const active = (to: string) => to !== '/' && route.path === to
</script>

<template>
  <header class="m-header" :class="{ 'm-header--home': route.path === '/' }">
    <div v-if="notices.length || topLinks.length || editing" class="m-notice">
      <div class="m-wrap m-notice__row">
        <RhText v-if="editing" tag="p" class="m-pre" path="notices" :value="p.notices" ph="Avisos do topo, um por linha" ml />
        <p v-else>{{ notices[cur] ?? notices[0] }}</p>
        <nav v-if="topLinks.length" aria-label="Atalhos">
          <TButton v-for="l in topLinks" :key="l.label" :link="l.link" source="topo">{{ l.label }}</TButton>
        </nav>
      </div>
    </div>
    <div class="m-wrap m-top">
      <button type="button" class="m-burger" :aria-expanded="open" :aria-label="open ? 'Fechar menu' : 'Abrir menu'" @click="open = !open">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
          <path v-if="!open" d="M3 7h18M3 12h18M3 17h18" /><path v-else d="M6 18 18 6M6 6l12 12" />
        </svg>
      </button>
      <nav class="m-nav" aria-label="Menu">
        <TButton v-for="(m, i) in nav" :key="i" :link="m.link" :class="{ 'm-on': active(m.link) }">{{ m.label }}</TButton>
        <NuxtLink v-if="blog.enabled" :to="blog.path">Blog</NuxtLink>
      </nav>
      <NuxtLink to="/" class="m-top__brand" :aria-label="`${name}, página inicial`"><BrandLogo :name="name" :logo="logo" /></NuxtLink>
      <div class="m-tools">
        <button type="button" class="m-tool" :aria-expanded="searching" aria-label="Buscar" @click="search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.800-3.800" /></svg>
          <span>Buscar</span>
        </button>
        <RhAccountButton class="m-tool" />
        <RhCartButton class="m-tool" />
      </div>
    </div>
    <div v-if="searching" class="m-searchbar">
      <div class="m-wrap"><SearchBox ref="box" :placeholder="company.text(p.searchPlaceholder)" /></div>
    </div>
    <div v-if="open" class="m-drawer">
      <nav class="m-wrap" aria-label="Menu completo">
        <TButton v-for="(m, i) in nav" :key="i" :link="m.link">{{ m.label }}</TButton>
        <NuxtLink to="/loja">Todos os produtos</NuxtLink>
        <NuxtLink v-for="m in menu" :key="m.id" :to="m.slug">{{ m.title }}</NuxtLink>
        <NuxtLink v-if="blog.enabled" :to="blog.path">Blog</NuxtLink>
        <NuxtLink to="/minha-conta">Minha conta</NuxtLink>
      </nav>
    </div>
  </header>
</template>
