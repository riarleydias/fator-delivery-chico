# Produtos Heróis — V3.1

**Versão:** V3.1 — documento 04/08
**Data:** 2026-07-15

## Critério de escolha

Presentacional, não um novo campo de dado. `data/menu.ts` não ganha nenhuma propriedade nova — a escolha do herói vive só em `HomePage.tsx` (camada de apresentação), como já acontece com o `highlight` passado manualmente ao `ProductCard`.

**Regra:** id fixo (`truckao`), com *fallback* automático para o próximo item `featured && available` caso o principal fique indisponível — nunca promove um produto esgotado a herói.

## Por que o Truckão

É o item de maior `basePrice` (R$ 27-34) entre os `featured: true`, na categoria mais vendável do cardápio (lanches) — o produto mais robusto da casa, exatamente o texto que a própria `shortDescription` já usa ("o mais robusto da casa"). Não é uma escolha nova de copy — é elevar visualmente um fato que já existe no cardápio.

## Composição (validada no Estudo A)

- Eyebrow "🔥 O mais pedido do Chico" (ícone Lucide `Flame`, não emoji — o emoji do estudo era só placeholder de velocidade).
- Mídia com o mesmo `categoryIcon` já usado no resto do sistema, sobre gradiente carvão+glow dourado.
- Nome grande, descrição curta (reaproveita `shortDescription` do produto, já existente).
- Preço "a partir de" + valor (reaproveita a mesma lógica de `displayPrice` do `ProductCard.tsx` — variantGroups[0].options[0]).
- CTA dourado sólido "Montar meu lanche" → link para `/produto/truckao` (rota já existente, zero rota nova).

## Card `destaque` no catálogo

Fora da seção Produto Herói, cada categoria que tiver um item `featured && available` diferente do herói global recebe **1** card com `highlight="destaque"` no próprio grid da categoria (borda dourada + selo "Destaque", reaproveitando `.selo--destaque` já existente desde a V3). Não substitui a seção "Preferidos da casa" já existente — soma um sinal visual a mais dentro do fluxo normal de navegação por categoria.

## O que fica de fora desta rodada

Múltiplos produtos heróis simultâneos, herói dinâmico por horário/estoque, e "novidade"/"oferta específica" citados no prompt (§8.3) — o prompt já orienta usar no máximo 1 herói principal + 2 de apoio na primeira versão; os 2 de apoio são cobertos pelos cards `destaque`, não por uma segunda seção herói.
