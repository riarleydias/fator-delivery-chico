# Direção Visual V3 — FATOR Delivery Essential / Chico

**Versão:** V3 — documento 02/06
**Data:** 2026-07-15
**Fonte oficial da marca:** logo real do Chico (arquivo enviado pelo Riarley nesta rodada) — selo circular, fundo preto, ilustração do Chico (cozinheiro, óculos, touca e jaleco branco), folhas douradas, faixa branca com "Chico" em vermelho escuro serifado + "Truck" branco, "Fast Food" em arco no topo, comida na base (suco, salgadinhos, espetinhos, sanduíche). Arquivo original em `public/brand/chico-logo-original.jpeg`, variantes otimizadas (WebP/PNG, 32–1024px) geradas a partir dele.

## Conceito central

> Comida de verdade, feita na chapa e no espeto.

Sensações-alvo: calor, fome, proximidade, confiança, rapidez, autenticidade, personalidade. Sensações proibidas: luxo, gourmetização, neon, tecnologia futurista, estética de franquia internacional, template genérico.

## Por que esta direção, não outra

Este documento não apresenta 2-3 alternativas para escolha — o prompt operacional do Riarley já veio com paleta exata, tipografia exata e regras de componente exatas, mais detalhado que qualquer cenário que este processo produziria do zero. O que este documento registra é o **cruzamento entre cada decisão do brief e um achado real dos 4 mapas AVS** (ver `01_DIAGNOSTICO_VISUAL_V2.md` e `vault/FATOR/Produtos/FATOR-Delivery-Essential/implantacoes/Chico/avs/avs-06-cenario-v3-aprovado.md` para a tabela completa) — a direção não foi aceita às cegas, foi verificada contra medição real antes de virar código.

## Paleta

| Cor | Hex | Uso |
|---|---|---|
| Carvão | `#171717` | presença estrutural — header, nav, hero, fundos de contraste |
| Preto de marca | `#050505` | uso restrito — nunca fundo de página |
| Papel | `#F7F4EF` | fundo claro de leitura — catálogo, checkout |
| Superfície | `#FFFFFF` | cards, formulários, modais |
| Vermelho Chico | `#A92F27` | ação — CTA, preço, conversão |
| Vermelho escuro | `#7F211C` | hover/pressed |
| Dourado | `#D89A3D` | destaque pontual — selo "Destaque", nunca fundo |
| Dourado escuro | `#8A5B1E` | texto sobre fundo dourado claro |
| Grafite | `#343434` | texto secundário |
| Cinza médio | `#6E6E6E` | descrições, labels |
| Linha | `#E6E0D8` | divisórias |
| Sucesso | `#2D6A4F` | só estado semântico — nunca cor de marca dominante |

Regra de ocupação (do próprio brief, confirmada pelo Mapa Cromático): fundo claro domina a leitura, carvão é presença, vermelho é ação pontual, dourado é destaque raro — nunca os dois (vermelho+dourado) saturados ao mesmo tempo no mesmo componente.

## Tipografia

Família única: **Manrope** (400/500/600/700/800), substitui por completo a dupla Fraunces+Public Sans+JetBrains Mono da V2. Fonte monoespaçada **removida do catálogo** (regra explícita do brief) — nenhum preço ou código usa mais fonte mono em lugar nenhum do sistema.

## Ícones

**Lucide** (`lucide-react`), única biblioteca — substitui os 6 emojis, 2 glifos soltos e 2 SVGs hand-rolled catalogados no Mapa de Microdetalhes da V2.

## Logo

Usada como está, sem redesenho/recorte/filtro (regra do brief). Aplicações: header (36px), hero da Home (84px, com borda dourada sutil), painel admin (36px), favicon (32/64px). Vetorização fica para rodada futura, quando houver arquivo fonte vetorial.

## Placeholder de foto

Sem foto real disponível (pendência documentada desde a V1/V2), cada categoria ganhou um ícone Lucide próprio (sanduíche/pizza/chama/copo) sobre um fundo gradiente quente, com o rótulo "Foto em atualização" sempre visível — nunca uma foto falsa ou de banco de imagens fingindo ser produto real do Chico.
