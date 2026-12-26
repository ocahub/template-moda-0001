# template-moda-0001 · Silhueta

Template de site da plataforma (00047) para **loja de moda**, com a loja do
[@ocahub/kit](https://www.npmjs.com/package/@ocahub/kit): editorial em preto e cinza-quente,
a marca gigante atrás do modelo recortado e uma página de produto própria.

![Capa](preview.png)

## Seções (`template.json`)

| Tipo | O que é |
|---|---|
| `header` | Faixa preta de avisos e atalhos, menu, marca no centro, busca, conta e carrinho |
| `product` | Textos da página do produto (global): pagamento, vantagens, medidas, entrega e trocas |
| `footer` | Rodapé preto com links, atendimento, pagamentos e WhatsApp flutuante |
| `hero` | A marca em letra gigante e, na frente, a pessoa recortada |
| `banner` | Foto inteira com título grande |
| `pagehead` | Topo das páginas internas |
| `lines` | Faixa preta com até 4 linhas da loja |
| `rail`, `tabs`, `grid` | Vitrines: escolhida, com abas e de categoria (com ordenação) |
| `looks` | Até 4 fotos altas com rótulo e link |
| `split` | Foto e texto, com números opcionais |
| `perks`, `stores`, `faq`, `text` | Benefícios, lojas físicas, perguntas e texto corrido |

**Foto do `hero`:** pessoa de corpo inteiro, **sem fundo** (PNG ou WebP transparente), uns
1300 px de altura. Marca de duas palavras abre um vão no meio, e a pessoa fica nele.

**Página do produto:** `app/pages/produto/[slug].vue` substitui a do kit. A cor vira bolinha
pelo nome (`app/utils/colors.ts`); um nome desconhecido aparece escrito.

**Produtos nas vitrines:** um por linha, pelo endereço. Para mostrar desconto, o preço antigo
depois de uma barra: `cardigan | 229,90`. O preço atual vem sempre da loja.

Paletas: preto e cinza-quente (padrão), preto e cinza frio, café e areia, marinho e névoa.
Fonte: Instrument Sans (servida pelo próprio site) ou a Helvetica do aparelho.

Fotos padrão em `public/_template/img`: [Unsplash](https://unsplash.com/license).
Fonte: [Instrument Sans](https://github.com/Instrument/instrument-sans) (OFL).

## Rodar

```bash
npm ci
RHFACTOR_STORE_ID=<loja> RHFACTOR_API_BASE=http://localhost:8085 npm run dev   # :3031
```

Sem conteúdo publicado no painel, o site mostra o padrão do `template.json`.
