# Diagnóstico de Intensidade — V3 → V3.1

**Versão:** V3.1 — documento 01/08
**Data:** 2026-07-15
**Branch:** `design/chico-v3-1-intensificacao-gastronomica`
**Responsável pela medição:** Coordenador (Playwright real, Método AVS — Mapa Cromático AVS-02 aplicado à V3 pela primeira vez; até aqui só a V2 tinha sido medida).

## Por que este diagnóstico existe

O prompt operacional V3.1 afirma que a V3 "possui cor, mas ainda não utiliza a cor como narrativa" e "possui uma interface funcional, mas ainda não desperta fome". Antes de aceitar esse diagnóstico como ponto de partida do redesenho, ele foi verificado com medição real — mesma disciplina usada em toda a série Chico (nenhuma alteração visual acontece "porque parece certo").

## Mapa Cromático real da V3 (Home + Produto, 4 breakpoints)

Medido via Playwright (`getBoundingClientRect()` + `background-color` computado, mapeado contra os hex reais de `tokens.css`), blocos estruturais (header, hero, cards, mídia de produto, CTA fixo, bottom-nav) tratados como unidades opacas — resíduo não coberto por bloco pintado atribuído ao `background-color` do `<body>`.

| Breakpoint | Rota | C — carvão | D — papel | E — branco (cards) | **A — vermelho** | **B — dourado** |
|---|---|---|---|---|---|---|
| 390px | Home | 2,2% | 15,4% | 82,4% | **0%** | **0%** |
| 390px | Produto | 3,6% | 92,6% | 3,4% | **0%** | **0%** |
| 768px | Home | 3,3% | 32,5% | 64,2% | **0%** | **0%** |
| 768px | Produto | 3,3% | 96,5% | 0% | **0%** | **0%** |
| 1440px | Home | 4,5% | 49,9% | 45,6% | **0%** | **0%** |
| 1440px | Produto | 2,9% | 97,0% | 0% | **0%** | **0%** |
| 1920px | Home | 3,6% | 62,2% | 34,2% | **0%** | **0%** |
| 1920px | Produto | 2,9% | 97,0% | 0% | **0%** | **0%** |

**Achado central, confirmado com número, não com opinião:** o vermelho Chico (`#A92F27`) e o dourado (`#D89A3D`) — as duas cores que existem justamente para carregar a identidade da marca — têm **0% de ocupação de área em qualquer combinação de rota e breakpoint testada**. Elas só aparecem como cor de texto/ícone/borda em elementos pequenos (preço, selo "Mais pedido", ícone ativo) — nunca como superfície. O prompt V3.1 estava certo: existe cor no sistema, mas ela não tem palco.

Depois do hero (`carvão`, 2-5% da página), a Home vira uma sequência ininterrupta de branco (card) → papel (respiro) → branco (card) → papel, sem nenhuma pausa de energia — confirmado visualmente na captura `capturas/baseline-home-390-scroll1.png`: dois cards consecutivos, placeholder idêntico, selo vermelho pequeno, zero diferenciação entre "Truckão" (produto mais caro/robusto do cardápio) e qualquer outro item.

A página de Produto é ainda mais extrema: **92-97% papel** em todos os breakpoints ≥768px — captura `capturas/baseline-produto-390.png` mostra um retângulo bege de placeholder, título, radio/checkbox brancos em fileira — visualmente indistinguível de um formulário administrativo. Nenhum vermelho ou dourado como superfície, só a cor `--vermelho` no preço (texto) e no ícone da variação selecionada.

## Continuidade cromática (regra AVS: nunca >2 telas consecutivas >50% da mesma cor)

**Violada.** Rolando a Home a partir do fim do hero, praticamente toda a extensão do scroll (85-97% do restante da página, dependendo do breakpoint) alterna só entre papel e branco — duas superfícies claras de luminância muito próxima, sem nenhuma pausa escura ou saturada até o rodapé/nav. Na página de Produto, o papel domina >90% da tela em 3 dos 4 breakpoints.

## Confirmação do achado do prompt: "produto herói inexistente"

O selo "Mais pedido" (`.selo--mais-pedido`, pílula vermelha 24px) é hoje o único diferenciador entre um produto e outro — mesmo tamanho de card, mesmo placeholder, mesma tipografia, para o Truckão (R$ 27-34, item mais robusto do cardápio) e para qualquer bebida de R$ 4. Não existe hierarquia visual real entre produtos.

## O que isso significa para a V3.1

Este diagnóstico confirma, com medição, os 3 achados que orientam a Etapa 2 (estudos de cenário):
1. **Cor precisa ganhar área, não só existir no token system** — vermelho e dourado saem de "cor de texto" para "cor de superfície" em pontos estratégicos (produto herói, CTA, pausas de ritmo).
2. **Precisa existir ao menos 1 produto herói com tratamento estrutural diferente**, não só um selo sobre o card padrão.
3. **A página de Produto precisa de uma pausa escura/saturada** — hoje é 92-97% papel do início ao fim, o oposto do ritmo que o hero (carvão) promete na Home.

Capturas completas de referência: `capturas/baseline-home-390.png`, `baseline-home-390-scroll1.png`, `baseline-home-390-scroll2.png`, `baseline-produto-390.png`, `baseline-home-1440.png`, `baseline-produto-1440.png`.
