# Placeholders Provisórios — V3.1

**Versão:** V3.1 — documento 05/08
**Data:** 2026-07-15
**Pendência que segue de pé:** fotos reais dos produtos continuam não existindo — nada nesta rodada finge o contrário. O rótulo "Foto em atualização" é preservado em 100% dos placeholders, sem exceção.

## Sistema por categoria (`data-categoria` no elemento de mídia, CSS puro)

Reaproveita o `categoryIcon()` já existente (`utils/categoryIcon.tsx`) — nenhum ícone novo, nenhuma lib nova. O que muda é só o fundo (gradiente) atrás do ícone, por categoria:

| Categoria | Ícone (já existente) | Direção do gradiente (só tokens já existentes) |
|---|---|---|
| `lanches` | `Sandwich` | Radial dourado→carvão (mais quente/escuro — a categoria do herói) |
| `sanduiches` | `Sandwich` | Linear papel→vermelho sutil na borda |
| `pasteis` | `Pizza` | Radial dourado quente, mais claro que lanches (sugestão de crocância/massa) |
| `espetinhos` | `Flame` | Linear carvão→terracota (usa `--vermelho-escuro`, não cor nova) — sugestão de brasa |
| `bebidas` | `CupSoda` | Linear cinza-claro→vermelho pontual (contraste deliberado com as categorias "quentes") |

Todos os gradientes usam só `--carvao`/`--preto-marca`/`--vermelho`/`--vermelho-escuro`/`--dourado`/`--paper`/`--cinza-medio` — zero hex novo.

## Onde se aplica

- `.product-card__media` (grid de catálogo) — via `data-categoria={product.categoryId}`.
- `.pdp-media` (página de produto) — mesmo atributo, tratamento um pouco mais rico (o estudo B usa glow radial mais evidente, já que a mídia de produto é maior e é o primeiro elemento da tela).
- Seção Produto Herói usa o gradiente de `lanches` fixo (é sempre um lanche, por critério do documento 04) combinado com o próprio fundo vermelho/carvão da seção.

## Proibições confirmadas (nenhuma violada)

Nenhuma foto de banco de imagens, nenhuma imagem gerada por IA fingindo produto real, nenhum ícone novo fora do Lucide já em uso, nenhum clipart. O grafismo é 100% CSS (gradiente + o ícone vetorial já existente) — zero asset novo, zero peso de imagem adicional no bundle.

## Transição futura

Quando as fotos reais chegarem, o `data-categoria` sai (ou vira irrelevante) e o `<img>` real substitui o ícone — a estrutura do card/mídia (proporção, raio, posição do selo) não muda, exatamente como a V3 já havia planejado.
