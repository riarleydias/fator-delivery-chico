# Design System V3 — FATOR Delivery Essential / Chico

**Versão:** V3 — documento 03/06
**Data:** 2026-07-15
**Fonte de verdade real:** `src/styles/tokens.css` — este documento é a leitura tabular dela; em caso de divergência, o CSS manda.

## Espaçamento (escala 4·8 — mantida da V2, disciplina já validada)

`--sp-1:4px` · `--sp-2:8px` · `--sp-3:12px` · `--sp-4:16px` · `--sp-6:24px` · `--sp-8:32px` · `--sp-10:40px` · `--sp-12:48px` · `--sp-16:64px`

## Raio

| Token | Valor | Uso |
|---|---|---|
| `--radius-card` | 12px | cards, hero, mídia de produto |
| `--radius-control` | 8px | botões, inputs |
| `--radius-pill` | 999px | chips, tags, badges |

Moderado — nem o "sharp" 2-4px da V1/V2 ("ficha de pedido"), nem arredondamento excessivo (proibido pelo brief). Alvo: "sensação de aplicativo", não cardápio impresso nem template genérico de IA.

## Sombra (3 níveis reais — achado do Mapa 4: V2 tinha 1 só, uso inconsistente)

`--shadow-rest` · `--shadow-hover` · `--shadow-float` — repouso, hover de card, elementos flutuantes (WhatsApp, CTA fixo).

## Movimento (timings documentados — achado do Mapa 4: V2 não tinha nenhum)

`--motion-fast:160ms` (hover, foco) · `--motion-base:200ms` (cards, transições padrão) · `--motion-slow:320ms` (reservado para entrada de elemento maior). `prefers-reduced-motion` respeitado globalmente, sem exceção.

## Tipografia

Família única **Manrope**, pesos 400/500/600/700/800.

| Token | Mobile | Desktop | Uso |
|---|---|---|---|
| `--fs-hero` | 32px/1.12 | 52px (`--fs-hero-desktop`) | título do hero |
| `--fs-secao` | 24px/1.18 | 32px (`--fs-secao-desktop`) | título de seção |
| `--fs-produto` | 17px/1.3 | 20px (`--fs-produto-desktop`) | nome do produto |
| `--fs-desc` | 14px/1.5 | — | descrição |
| `--fs-preco` | 19px/1.1 | 21px (`--fs-preco-desktop`) | preço |
| `--fs-label` | 12px/1.3 | — | rótulo pequeno |
| `--fs-body` | 15px/1.5 | — | corpo padrão |

## Componentes-chave (classes CSS, `src/styles/global.css`)

| Componente | Classe | Nota |
|---|---|---|
| Header | `.site-header` | carvão, sticky |
| Hero (abertura de marca) | `.hero`, `.hero--card` | novo na V3 — Home não tinha nenhuma seção equivalente |
| Card de produto | `.product-card` | placeholder com ícone de categoria + selo + CTA embutido |
| Card de seleção (variação/adicional) | `.radio-option`, `.checkbox-option` + `.selection-dot` | substitui radio/checkbox nativo genérico |
| Preço | `.price-row` | sem linha pontilhada (removida — regra explícita do brief), sem fonte mono |
| Selo | `.selo--destaque` / `.selo--mais-pedido` / `.selo--indisponivel` / `.selo--novo` | dourado/vermelho/carvão/verde, nunca todos ao mesmo tempo |
| Stepper de checkout | `.checkout-stepper`, `.checkout-step` | numeração circular, vermelho=ativo, verde=concluído |
| Bloco administrativo | `.metric-tile`, `.admin-row` | vocabulário próprio, não reaproveita `.product-card` da loja (achado do Mapa 2: painel e loja tinham ocupação cromática quase idêntica na V2) |
| CTA fixo de produto | `.pdp-sticky-cta` | "Adicionar — R$ XX,XX", acima da altura da bottom-nav |

## Divergências conscientes do brief original (com justificativa)

- **Raio 12px em vez de um valor único fixo** — o brief pede "moderado, não excessivo" sem valor exato; 12px/8px foi a escolha, documentada aqui para não virar "no olho" numa próxima rodada.
- **`--cinza-medio` (#6E6E6E) mantido exatamente como especificado**, mesmo dando só 4,65:1 de contraste sobre `--paper` (o mínimo AA é 4,5:1) — passa, mas com margem apertada. Registrado como achado de acessibilidade, não corrigido unilateralmente por ser valor exato do brief.
