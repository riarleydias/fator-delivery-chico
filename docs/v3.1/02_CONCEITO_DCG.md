# Conceito DCG — Design de Conversão Gastronômica (V3.1)

**Versão:** V3.1 — documento 02/08
**Data:** 2026-07-15
**Status:** direção validada pelo Riarley (3 estudos de cenário aprovados "como está") — este documento formaliza o que foi aprovado em regra reutilizável, antes da aplicação completa (Etapas 4-8).

## Conceito central

> Isso aumenta a vontade de pedir?

Toda decisão desta rodada responde a essa pergunta antes de qualquer outra. Não é um teste estético — é o gate de aprovação de cada elemento novo (ver `08_AUDITORIA_FINAL.md` para os 10 gates completos).

## O que os 3 estudos provaram (evidência, não opinião)

- **Estudo A (Home)** — inserir uma seção de "pausa quente" (Produto Herói, gradiente carvão→vermelho com glow dourado) imediatamente após o hero resolve o problema medido no diagnóstico: a Home deixa de ser papel→branco→papel ininterrupto e ganha uma segunda âncora escura logo no topo, antes de qualquer scroll.
- **Estudo B (Produto)** — a mesma "luz quente" (gradiente radial dourado sobre carvão) no placeholder de mídia, um eyebrow de categoria e um price row mais confiante tiram a página de produto da estética de formulário sem tocar em nenhum campo funcional.
- **Estudo C (Cards)** — 4 variantes cobrem os casos reais do catálogo: `comum` (padrão), `destaque` (borda dourada, para o item mais pedido de cada categoria), `herói` (só a seção de abertura da Home), `horizontal` (reservado para listas futuras — carrinho já é visualmente denso o suficiente sem precisar dessa variante nesta rodada).

## Regra cromática (Frente 01, formalizada)

| Cor | Função aprovada | Onde NÃO usar |
|---|---|---|
| `--carvao` / `--preto-marca` | Presença — hero, seção Produto Herói, fundo de mídia de produto (gradiente), card herói | Fundo contínuo de catálogo/checkout |
| `--vermelho` / `--vermelho-escuro` | Ação — CTA, preço, gradiente do Produto Herói, borda de seleção ativa, CTA fixo de produto | Decoração sem função de ação |
| `--dourado` / `--dourado-escuro` | Destaque — eyebrow, selo, borda de card `destaque`, glow em fundo escuro, underline de título de seção | Fundo dominante de qualquer tela |
| `--paper` | Leitura — catálogo, formulários, respiro entre blocos de energia | — |
| `--surface` (branco) | Cards, controles | — |

**Ritmo aprovado para a Home:** hero (carvão) → Produto Herói (vermelho/carvão) → busca+categorias (papel) → catálogo com cards `destaque` pontuais (papel/branco, dourado só nas bordas) → seções seguintes mantêm o padrão papel/branco, mas cada categoria agora carrega ao menos 1 card `destaque` quando existir item `featured` disponível — evita a "sequência ininterrupta de superfícies claras" medida no diagnóstico sem exigir uma pausa escura a cada seção (isso pareceria decoração sem função — reprovado pelo próprio gate do prompt: "adicionar mais vermelho/dourado sem intenção").

## Produto Herói — critério (formalizado em `04_PRODUTOS_HEROIS.md`)

Um produto por carga de Home, escolhido por id fixo (decisão de apresentação, não de dado — `data/menu.ts` não ganha nenhum campo novo). Critério: item `featured: true` de maior `basePrice` na categoria mais vendável (lanches) — hoje resolve para **Truckão**. Se o item escolhido ficar indisponível (`available: false`), cai automaticamente para o próximo `featured` disponível — nunca mostra um produto esgotado como herói.

## Sistema de placeholder por categoria (formalizado em `05_PLACEHOLDERS_PROVISORIOS.md`)

Cada categoria ganha um gradiente próprio (todos derivados só de `--carvao`/`--vermelho`/`--dourado`/`--paper`/cinza, nenhuma cor nova) + o ícone Lucide já existente em `categoryIcon.tsx` — nenhum ícone novo, nenhuma biblioteca nova, texto "Foto em atualização" preservado em todos.

## Microinterações e luz (Frentes 12-13, aplicadas com timing já existente)

Reutiliza os tokens `--motion-fast/base/slow` já definidos (nenhum novo timing). O glow do hero/Produto Herói/mídia de produto é `radial-gradient` estático — sem `filter: blur()` pesado, sem glassmorphism, sem gradiente animado (proibido pelo prompt, item 13.4).

## O que NÃO muda

Nenhum novo token de cor, nenhuma nova biblioteca de ícone, nenhuma fonte nova, nenhum campo novo em `data/menu.ts`/`data/categories.ts`, nenhuma rota nova, nenhuma mudança em `state/`/`storage/`/`services/`. A faixa "Combina com" da página de produto (Etapa 5) é leitura de produtos já existentes + link para a rota de produto já existente — zero lógica de carrinho nova.
