# Mapa de Componentes V3 — FATOR Delivery Essential / Chico

**Versão:** V3 — documento 04/06
**Data:** 2026-07-15
**Objetivo:** registrar o que foi reconstruído visualmente vs. o que ficou congelado (lógica), componente a componente — para quem revisar o PR saber exatamente onde olhar.

## Camada congelada (lógica intocada)

`src/data/`, `src/state/`, `src/storage/`, `src/services/`, `src/hooks/`, `src/types/`, `src/utils/format.ts`, `src/utils/id.ts`, `src/utils/beep.ts` — zero linha alterada além do necessário para a camada visual (nenhuma).

## Camada reconstruída

| Arquivo | O que mudou |
|---|---|
| `styles/tokens.css` | Reescrito por completo — nova paleta, tipografia, raio, sombra, movimento |
| `styles/global.css` | Reescrito por completo — todo componente visual, ~15 classes novas (hero, metric-tile, admin-row, checkout-step, selection-dot, pdp-*, selo) |
| `components/CustomerLayout.tsx` | Logo real no header, ícones Lucide (antes: SVG de carrinho hand-rolled) |
| `components/ProductCard.tsx` | Placeholder com ícone de categoria + selo + CTA embutido (antes: retângulo com texto) |
| `components/PriceRow.tsx` | Remove linha pontilhada |
| `utils/categoryIcon.tsx` | **Novo** — mapa categoria→ícone Lucide, compartilhado entre card e página de produto |
| `pages/HomePage.tsx` | Hero de abertura de marca (novo), ícones no lugar de emoji |
| `pages/ProductPage.tsx` | Cards de seleção com indicador próprio, CTA fixo mobile |
| `pages/CartPage.tsx` | Remove fonte mono, tag genérica em vez de `tag--tradicional`/`tag--provisorio` (não existem mais) |
| `pages/checkout/*.tsx` (5 arquivos) | Stepper reconstruído, ícones em pagamento/entrega, sem fonte mono |
| `pages/OrderTrackingPage.tsx` | Timeline com ícone de check, sem fonte mono |
| `pages/MyOrdersPage.tsx` | Tag de status atualizada |
| `pages/admin/*.tsx` (6 arquivos) | Vocabulário visual próprio (metric-tile/admin-row), ícones Lucide no lugar de emoji |

## Bugs reais encontrados e corrigidos durante a reconstrução (não existiam como tarefa — apareceram testando)

1. **`<span>` inline sem `display:block`** fazia a logo do hero/header ignorar `width`/`height` e estourar o layout. Corrigido em `.brand-lockup__mark`/`.hero__mark`.
2. **`h2` herdava `color:var(--carvao)` (escuro) mesmo dentro do `.hero` (fundo escuro)** — título invisível. Corrigido com `color:#fff` explícito em `.hero__title`.
3. **`html, body, #root { height: 100% }` (herdado da V2) transformava o `<body>` em container de rolagem interno** — `window.scrollTo`/`scrollY` não funcionavam (a rolagem real acontecia dentro do body, não na janela). Trocado para `min-height`. Esse bug já existia na V2 — não afetava o uso humano normal (mouse/touch scroll continuavam funcionando), mas quebrava qualquer script que dependesse da API `window.scroll*`.
4. **CTA fixo do produto e a navegação inferior (bottom-nav) competiam pelo mesmo `bottom:0`** — a nav cobria parte do botão "Adicionar". Corrigido com offset.
5. **Foco de teclado invisível nos radio/checkbox customizados** — o `<input>` real ficou `.sr-only` (1x1px), então o `outline` de foco não tinha como aparecer nele. Corrigido com `:focus-within` no elemento pai visível.
6. **Overflow horizontal real em `main.page` a 390px** (achado pelo gate final, não pela auto-checagem) — `.page`, item flex de `.app-shell`, não tinha `min-width: 0`, então herdava a largura mínima de conteúdo da linha de chips (`.category-nav`) e esticava além do viewport (509px na Home, 720px no admin) — cortando a headline do hero mobile no meio da palavra "peça" e estourando o painel admin. Mascarado na auto-checagem original porque `document.documentElement.scrollWidth` fica cego a esse overflow quando há `overflow-x:hidden` em `html`/`body` (como neste projeto); `document.body.scrollWidth` expõe o problema real. Corrigido com `min-width: 0; width: 100%;` em `.page` (`src/styles/global.css:66-72`). Reverificado pelo gate final com evidência própria — ver `06_AUDITORIA_FINAL_V3.md`.

Todos os 6 confirmados corrigidos com re-teste automatizado (Playwright), não só inspeção visual — ver `05_RELATORIO_DE_IMPLEMENTACAO_V3.md`.
