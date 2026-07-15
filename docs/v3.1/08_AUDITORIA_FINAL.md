# Auditoria Final — V3.1

**Versão:** V3.1 — documento 08/08
**Data:** 2026-07-15
**Status:** rascunho pré-gate — a seção "Veredito do gate" abaixo é preenchida pelo QA independente (papel de Otto), contexto fresco, antes da abertura do PR. O Coordenador (quem implementou) não pode aprovar o próprio trabalho — regra fixa da agência, já seguida na V3 (que foi REPROVADA na 1ª rodada e corrigida antes do PR).

## Auto-checagem do Coordenador (evidência técnica, não substitui o gate)

| Gate do prompt V3.1 | Status (auto-checagem) | Evidência |
|---|---|---|
| 9 — Performance | ✅ | Build limpo em todos os commits; bundle 320,79KB JS/95,81KB gzip (+1,1% da V3); zero dependência nova; contraste AA real calculado para os 10 pares de cor novos (todos passam) |
| 8 — Controle | ✅ | Só 2 blocos de área usam vermelho/carvão fora do hero (Produto Herói + faixa Combina com); nenhum efeito acima de 320ms; zero glow neon/parallax/confete/bounce — checado por leitura direta do CSS novo |
| 7 — Microinterações | ✅ | Todo CTA novo/alterado tem hover+foco+active testado (foco de teclado confirmado via Tab real, outline 3px vermelho no CTA do Produto Herói) |
| 1 — Desejo | Pendente de olhar fresco | Produto Herói + placeholder por categoria + eyebrow — depende de julgamento humano/fresco sobre "aumenta a vontade de pedir" |
| 2 — Identidade | Pendente de olhar fresco | Pergunta "sem a logo, ainda pareceria o Chico?" é de julgamento, não métrica |
| 3 — Cor como narrativa | Pendente de olhar fresco (mas com número por trás) | Diagnóstico mediu 0% de vermelho/dourado antes; recontagem pós-V3.1 não foi refeita nesta rodada — recomendo ao gate rodar o mesmo script de `01_DIAGNOSTICO_DE_INTENSIDADE.md` contra o build da V3.1 antes de julgar |
| 4 — Produto herói | ✅ (estrutural) / pendente de olhar fresco (efeito) | Existe 1 produto herói com tratamento estrutural diferente (seção própria, não só selo) — se ele "funciona" de verdade é julgamento fresco |
| 5 — Placeholders | ✅ (estrutural) / pendente de olhar fresco (efeito) | 5 categorias com gradiente próprio, zero placeholder idêntico entre categorias — se "parece rico o suficiente" é julgamento fresco |
| 6 — Conversão | Pendente de olhar fresco | Fluxo funcional idêntico à V3 (zero regressão, ver smoke-test) — se a nova camada visual deixa "o que comprar/como escolher/quanto custa/como adicionar/como finalizar" mais claro ou só mais bonito é julgamento fresco |
| 10 — Produto FATOR (pergunta final) | Pendente de olhar fresco | Pergunta de julgamento — não é métrica que o Coordenador possa se autoaprovar |

## Veredito do gate (Otto)

*(Aguardando execução — ver task de gate final antes da abertura do PR.)*

## Comparação V3 × V3.1

| | V3 (baseline desta rodada) | V3.1 |
|---|---|---|
| Ocupação de vermelho/dourado (Home, todos os breakpoints) | 0% | A recontar pelo gate — ver recomendação na linha "Cor como narrativa" acima |
| Produto herói | Inexistente (só selo "Mais pedido" no card padrão) | Seção própria, vermelho/carvão, glow dourado, CTA dedicado |
| Placeholder de mídia | Um único bege plano, igual em todas as categorias | 5 gradientes distintos por categoria |
| Status de pedido (admin/cliente) | Todos os estados com a mesma tag verde | 4 cores semânticas distintas por fase do pedido |
| Bundle JS | 317,17KB / 95,08KB gzip | 320,79KB / 95,81KB gzip (+1,1%) |

## Capturas

Ver `docs/v3.1/capturas/` — estudos de cenário aprovados (`estudo-*.png`) + Home/Produto/Carrinho/Confirmação/Admin da V3.1 em múltiplos breakpoints (`v31-*.png`) + baseline da V3 antes da rodada (`baseline-*.png`).
