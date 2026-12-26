/**
 * Amostras de cor: o cadastro guarda só o nome ("verde militar", "azul marinho"); o site
 * desenha a bolinha. Vale a chave mais comprida contida no nome; duas cores no nome
 * ("preto com cinza") dividem a bolinha ao meio; nome desconhecido fica só no texto.
 */
const COLORS: Record<string, string> = {
  'preto': '#111111', 'black': '#111111', 'new black': '#1b1b1d', 'preto black mescla': '#26262a', 'm black': '#1c1c1f',
  'branco': '#ffffff', 'off white': '#f3efe6', 'cru': '#ece2cf', 'aveia': '#e4d8c2', 'areia': '#dcc9a6', 'bege': '#d8c3a0',
  'camel': '#c19a6b', 'caramelo': '#b3713a', 'paçoca': '#c39a6a', 'castor': '#8d7460', 'castro': '#8d7460', 'marrom': '#5c3d2b',
  'chocolate': '#4a2f24', 'couro': '#a0622f', 'cinza': '#9a9da1', 'cinza escuro': '#55585c', 'prata': '#c3c6ca', 'grafite': '#4a4d52',
  'chumbo': '#3c3f44', 'hematita': '#54565c', 'marinho': '#17233f', 'profundo': '#152238', 'azul': '#2f5fa8', 'azul claro': '#8fb9e6',
  'azul medio': '#4c78b4', 'azul royal': '#2447a8', 'azul marinho': '#17233f', 'jeans': '#5f7fa8', 'dark jeans': '#2c3f5e', 'indigo': '#2b5a86',
  'rolex': '#1f5c46', 'verde': '#2f6b4d', 'verde militar': '#4b5238', 'militar': '#4b5238', 'verde oliva': '#6a6b3f', 'oliva': '#6a6b3f',
  'verde mint': '#8fc4ae', 'mint': '#8fc4ae', 'victorian green': '#1f8a6b', 'atol': '#3fa3a8', 'vermelho': '#b3202c', 'marsala': '#7a2436',
  'marselha': '#8f2f33', 'bordeaux': '#5e1a2a', 'vinho': '#5b1c2c', 'vino': '#5b1c2c', 'berinjela': '#4a2439', 'uva': '#6d3a6f',
  'lilas': '#b9a3d0', 'rosa': '#e3a5b5', 'laranja': '#d9692b', 'amarelo': '#e8b93a', 'mostarda': '#c3922e', 'dourado': '#b8953f'
}
const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
const KEYS = Object.keys(COLORS).map(k => [norm(k), COLORS[k]!] as const).sort((a, b) => b[0].length - a[0].length)
const one = (name: string) => KEYS.find(([k]) => new RegExp(`(^|\\W)${k}(\\W|$)`).test(name))?.[1] ?? null

/** O fundo CSS da amostra, ou nulo quando o nome não diz a cor. */
export function colorSwatch(value: string): string | null {
  const parts = norm(value).split(/\s+(?:com|e)\s+|\//).map(one).filter((c): c is string => !!c)
  if (!parts.length) return null
  return parts.length > 1 ? `linear-gradient(135deg, ${parts[0]} 50%, ${parts[1]} 50%)` : parts[0]!
}
