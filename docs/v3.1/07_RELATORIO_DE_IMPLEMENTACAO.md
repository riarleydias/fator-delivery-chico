# Relatório de Implementação — V3.1

**Versão:** V3.1 — documento 07/08
**Data:** 2026-07-15
**Branch:** `design/chico-v3-1-intensificacao-gastronomica`

## O que foi entregue

1. Diagnóstico real de intensidade (Mapa Cromático AVS-02 aplicado à V3 pela primeira vez) — achado central: vermelho e dourado com 0% de ocupação de área em qualquer tela/breakpoint testado.
2. 3 estudos de cenário isolados (Home+Produto Herói, Produto, sistema de card) — apresentados e **aprovados explicitamente pelo Riarley antes de qualquer aplicação** (gate da Etapa 2, também exigência do Método AVS).
3. Sistema DCG documentado (regra cromática por cor/função, critério de produto herói, placeholder por categoria) antes da aplicação.
4. **Home:** seção Produto Herói nova (Truckão, com fallback automático), títulos de seção com eyebrow + underline vermelho, cards com placeholder por categoria (gradiente CSS) e destaque dourado para itens `featured`.
5. **Produto:** mídia com luz quente por categoria, eyebrow, price row redesenhado, faixa "Combina com" (2 sugestões de categoria complementar).
6. **Carrinho/Confirmação/Admin:** subtotal com peso visual real, confirmação de pedido como momento de recompensa (faixa vermelho/carvão + selo dourado), status de pedido com cor semântica própria por estado (antes todos idênticos).
7. `.btn--primary` (CTA em toda a aplicação) ganha gradiente + profundidade — reforça a ação principal em qualquer tela, não só nas novas.
8. Zero alteração em `data/`, `state/`, `storage/`, `services/` — confirmado por `git diff --stat` e reexecução do smoke-test funcional completo.

## Verificação executada (não presumida)

- **Build:** limpo em todos os commits da branch.
- **Overflow:** 7 breakpoints × 11 rotas = 77 combinações, `body.scrollWidth` vs `window.innerWidth` (método correto, aprendido do bug real da V3) — zero overflow.
- **Múltiplos `<h1>`:** zero ocorrência nas 77 combinações.
- **Console:** zero erro nas 77 combinações.
- **Contraste:** 10 pares de cor novos calculados por luminância real — todos passam AA texto normal (mínimo 4,96:1, folga confortável de tudo).
- **Foco de teclado:** testado via `Tab` real (Playwright) no CTA novo do Produto Herói — outline de 3px visível, confirmado.
- **Bundle:** 320,79KB JS (95,81KB gzip) — cresceu ~1,1% em relação à V3 (317,17KB/95,08KB gzip), sem nenhuma nova dependência instalada — só componentes/CSS a mais.

## Bug real encontrado e corrigido durante a implementação (não existia no plano)

`h2` do Produto Herói herdava `color: var(--carvao)` da regra global — texto quase invisível no fundo escuro do gradiente. Mesma classe de bug já documentada na V3 (título do hero). Corrigido com `color: #fff` explícito, confirmado por captura antes/depois.

## Achado real de composição (não um bug, mas exposto pelo novo tratamento visual)

`.pdp-media` nunca teve breakpoint de desktop — `aspect-ratio: 4/3` numa largura de container de 1080px virava um retângulo de quase 800px de altura, dominando o topo da tela em 1440px+. Corrigido com `aspect-ratio: 21/9` a partir de 768px (banner, não bloco quadrado) — melhoria que também serve a V3, não só a V3.1, mas só foi notada porque o gradiente escuro tornou o problema visualmente óbvio.

## O que NÃO foi alterado

Rotas, modelagem de dados do cardápio, regras de negócio (variação obrigatória, troco, confirmação de maioridade, cancelamento), persistência local, lógica do painel administrativo — idênticas. Nenhum novo token de cor fora dos já existentes + 4 novos tokens de composição (`--gradient-heroi`, `--glow-dourado`, `--glow-dourado-sutil`, `--vermelho-soft`, `--dourado-soft` — todos combinações/tints dos hex já existentes, zero hex novo de marca).

## Pendências que seguem em aberto (não são desta rodada)

- Fotos reais dos produtos — placeholder por categoria (gradiente + ícone) segue como solução válida.
- Affordance visual de scroll na linha de filtros do admin mobile (ressalva não-bloqueante herdada da V3, ainda não tratada).
- Card `horizontal` (documentado no sistema DCG, mas nenhuma tela desta rodada precisou dele de fato).

## Próximo passo

Gate final (papel de Otto, agente com contexto fresco) comparando V3 × V3.1 contra os 10 gates do prompt V3.1 — ver `08_AUDITORIA_FINAL.md` — antes de abrir o PR para revisão do Riarley.
