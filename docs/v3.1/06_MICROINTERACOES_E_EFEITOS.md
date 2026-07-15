# Microinterações e Efeitos — V3.1

**Versão:** V3.1 — documento 06/08
**Data:** 2026-07-15

## Timing (reaproveita os tokens já existentes — nenhum novo)

`--motion-fast: 160ms` (hover, foco) · `--motion-base: 200ms` (padrão) · `--motion-slow: 320ms` (reservado). `prefers-reduced-motion` já respeitado globalmente desde a V3, sem exceção nova.

## O que ganhou feedback novo nesta rodada

| Elemento | Efeito | Timing |
|---|---|---|
| `.btn--primary` (CTA principal, app inteiro) | Gradiente vermelho→vermelho-escuro + sombra; hover eleva 1px e escurece; active recolhe | `--motion-fast` |
| `.produto-heroi__cta` | Elevação + sombra dourada mais forte no hover/foco | `--motion-fast` |
| `.combina-com__chip` | Fundo clareia no hover/foco (link para outro produto) | `--motion-fast` |
| `.product-card` | Já existia da V3 (elevação + sombra no hover) — sem mudança |

## Luz e profundidade (Frente 13, aplicada com moderação)

- `--glow-dourado` / `--glow-dourado-sutil`: `radial-gradient` estático, sem `filter:blur()` pesado — usados no hero, Produto Herói e mídia de produto das categorias "quentes" (lanches/espetinhos).
- `--gradient-heroi`: `linear-gradient` estático (carvão→vermelho-escuro→vermelho) — Produto Herói e alerta de recompensa da confirmação.
- Nenhum glow neon, nenhum gradiente animado, nenhum glassmorphism — proibições do prompt (§13.4) confirmadas não violadas por leitura direta do CSS novo.

## O que NÃO foi adicionado nesta rodada

Confete, parallax, bounce, shake, pulsação contínua — nenhum desses citados no prompt como proibidos (§12.4) foi implementado. O sistema de microinteração segue estritamente o vocabulário já validado na V3 (elevação sutil + sombra + mudança de cor), só estendido aos novos componentes.
