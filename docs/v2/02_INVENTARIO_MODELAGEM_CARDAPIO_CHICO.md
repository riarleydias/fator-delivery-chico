# INVENTÁRIO E MODELAGEM COMPLETA DO CARDÁPIO — CHICO

**Versão:** 2.0 (substitui a v1/v0.2 — snapshot preservado em `v1/`)
**Data:** 2026-07-14
**Responsável:** Equipe FATOR — síntese multidisciplinar (Especialista em Cardápios Digitais, UX Writer, Analista de Negócios, Arquitetura de Informação)
**Status:** Documento corrente — já usado como fonte de dados de `src/data/menu.ts` no protótipo funcional. Preços e composição vêm do cardápio físico real (4 fotos do Chico, recebidas em 2026-07-14). Restam apenas 2 lacunas de preço e a coleta de fotografia dos produtos — ver §6.9.
**Objetivo:** Transformar o cardápio atual do Chico (hoje em fotografia/Instagram/texto) em uma estrutura organizada, padronizada e pronta para cadastro no FATOR Delivery Essential — revisando, classificando, eliminando duplicação desnecessária e preparando o conteúdo para a interface digital.

> **Nota de v2:** as fotografias finais dos produtos (pratos prontos) **não bloqueiam** o wireframe nem o protótipo funcional — só a publicação comercial definitiva. O protótipo usa placeholders identificados ("Foto em atualização"), nunca imagem de banco de imagens ou gerada por IA fingindo ser produto real do Chico. Ver `01_ESCOPO...md` §0.

> **Atualização 2026-07-14:** o Riarley enviou 4 fotos do cardápio físico real do Chico (placas do truck + print do catálogo do WhatsApp Business). Isso substitui quase toda a versão 0.1 deste documento, que trabalhava com a lista do briefing sem preço. **2 correções de nome identificadas** entre o que constava no briefing original (provavelmente transcrito por voz) e o cardápio físico real — tratadas como o cardápio físico prevalecendo, registradas abaixo para rastreabilidade:
> - "Carne e girassol" (briefing) → **"Carne e Gairoba"** (cardápio real, pastel).
> - "Carne bovina" / "Frango com bacon" / "Kafta bovina" / "Kafta de quibe" (briefing) → **"Carne de Vaca" / "Franbacon" / "Kafta de Vaca" / "Kafta de Kibe"** (cardápio real, espetinhos) — mesma composição, nome oficial do Chico prevalece.

---

## 6.1 Objetivo do documento (reafirmado)

Não é uma simples transcrição do cardápio em lista. A equipe organizou, revisou, classificou, identificou inconsistências, eliminou duplicações desnecessárias, propôs regras de variação/adicional, e preparou o conteúdo no formato que a interface digital do Documento 01 exige.

---

## 6.2 Fontes disponíveis

- **Cardápio físico real do Chico — 4 fotografias recebidas em 2026-07-14** (placas do truck: Lanches, Sanduíche no Pão Francês + Pastel, Espetinhos + Cerveja Garrafa/Long Neck; print do catálogo do WhatsApp Business: Cerveja Lata, Bebidas de Dose, Sucos/Água/Refrigerantes, Energéticos). **Fonte primária desta versão** — preços e composição vêm diretamente daqui, não são mais suposição.
- Lista de produtos e categorias fornecida no prompt-mestre original (seção 6.4) — usada como estrutura de partida, agora confirmada/corrigida contra o material real.
- Fotografias dos próprios produtos (pratos prontos) — **ainda não disponíveis**. As 4 fotos recebidas são do cardápio impresso (texto/preço), não dos produtos fotografados para uso na loja digital.
- Logotipo atual — não disponível.

---

## 6.3 Estrutura obrigatória do inventário (modelo de campo por produto)

| Campo | Descrição |
|---|---|
| Código interno | Identificador único do produto no sistema |
| Categoria principal | Ex.: Lanches |
| Subcategoria | Ex.: Hambúrguer artesanal |
| Nome do produto | Nome comercial, como aparece na loja |
| Descrição curta | Texto para o card de listagem |
| Descrição completa | Ingredientes, para a tela de detalhe |
| Preço base | Valor inicial do produto |
| Tipo de preço | Fixo ou variável (varia por variação escolhida) |
| Variação obrigatória | Ex.: tradicional ou artesanal |
| Adicionais permitidos | Grupo aplicável |
| Limite de adicionais | Quando existir |
| Observação livre | Permitida ou não |
| Foto | Disponível, faltante ou inadequada |
| Destaque | Sim ou não |
| Disponibilidade | Ativo ou inativo |
| Ordem | Posição de exibição no cardápio |
| Pendência | Informação a confirmar |

---

## 6.4 Inventário por categoria

### Lanches

**Achado confirmado nesta rodada:** todos os 4 primeiros lanches (Truckão, Truck Premium, Truckinho, Truck Kids) têm variação obrigatória de tipo de hambúrguer (tradicional/artesanal), **cada uma com preço próprio** — não é um adicional opcional, é a variação que define o preço base do produto. O Truck Vegetariano é o único que **não** tem essa variação (não leva hambúrguer/carne — é à base de ovo).

| Código | Nome | Descrição completa (ingredientes, do cardápio real) | Variação (tipo de hambúrguer) | Preço | Grupo de adicionais |
|---|---|---|---|---|---|
| LAN-01 | Truckão | Pão, 2 hambúrgueres, bacon, 2 ovos, salsicha, presunto, mussarela, milho, alface, tomate, batata palha e maionese | Artesanal | R$ 34,00 | Grupo — Adicionais para lanches |
| | | | Tradicional | R$ 27,00 | |
| LAN-02 | Truck Premium | Pão, hambúrguer, bacon, ovo, presunto, mussarela, milho, alface, tomate, batata palha e maionese | Artesanal | R$ 24,00 | Grupo — Adicionais para lanches |
| | | | Tradicional | R$ 21,00 | |
| LAN-03 | Truckinho | Pão, hambúrguer, presunto, mussarela, alface, tomate, batata palha e maionese | Artesanal | R$ 20,00 | Grupo — Adicionais para lanches |
| | | | Tradicional | R$ 18,00 | |
| LAN-04 | Truck Kids | Pão, hambúrguer, mussarela e maionese | Artesanal | R$ 14,00 | Grupo — Adicionais para lanches (a validar se todos os itens do grupo se aplicam a uma porção infantil — ver §6.9) |
| | | | Tradicional | R$ 12,00 | |
| LAN-05 | Truck Vegetariano | Pão, 2 ovos, mussarela, cheddar, alface, tomate, milho, batata-palha e maionese | Sem variação (produto único) | R$ 24,00 | Grupo — Adicionais para lanches (a confirmar se algum adicional de origem animal deveria ficar oculto por padrão nesse produto — ver §6.9) |

**Categoria "Lanches" — resumo:** 5 produtos, 9 combinações de preço (4 produtos × 2 variações + Truck Vegetariano sem variação). Nenhuma duplicação — pendência de variação do Documento 01 §23 item 10 está **resolvida**.

---

### Sanduíches no pão francês

| Código | Nome | Descrição completa | Preço | Grupo de adicionais |
|---|---|---|---|---|
| SAN-01 | Filé mignon especial | Pão francês, filé mignon, tomate, alface, mussarela e ovo | R$ 36,00 | Grupo — Adicionais para sanduíches |
| SAN-02 | Lombo suíno | Pão francês, lombo suíno, tomate, alface, mussarela e ovo | R$ 32,00 | Grupo — Adicionais para sanduíches |

**Categoria "Sanduíches no pão francês" — resumo:** 2 produtos, preço fixo, sem variação obrigatória — só adicionais opcionais.

---

### Pastéis

**Decisão de modelagem mantida (ver justificativa em §6.5): os 16 sabores viram 1 produto "Pastel" com variação obrigatória de sabor — agora com preço real por variação (3 faixas confirmadas no cardápio, não mais suposição).**

| Código | Produto | Variação (sabor) | Descrição (quando o cardápio real especifica) | Preço |
|---|---|---|---|---|
| PAS-01 | Pastel | Carne | — | R$ 18,00 |
| | | Frango | — | R$ 18,00 |
| | | Queijo | — | R$ 18,00 |
| | | Pizza | Mussarela, presunto, milho e orégano | R$ 18,00 |
| | | Calabresa | Calabresa, cebola, mussarela e orégano | R$ 18,00 |
| | | Atum | Mussarela, atum e orégano | R$ 18,00 |
| | | Banana | Mussarela, banana e canela | R$ 18,00 |
| | | Carne e queijo | — | R$ 21,00 |
| | | Frango c/ Catupiry | — | R$ 21,00 |
| | | Frango c/ palmito | — | R$ 21,00 |
| | | Carne e Gairoba | — | R$ 21,00 |
| | | Palmito | — | R$ 21,00 |
| | | Carne com jiló | — | R$ 21,00 |
| | | Romeu e Julieta | Queijo e goiabada | R$ 21,00 |
| | | Chocolate | Nutella | R$ 21,00 |
| | | Camarão | — | R$ 23,00 |

**Confirmado: preço varia por sabor, em 3 faixas** — R$ 18,00 (7 sabores "básicos"), R$ 21,00 (8 sabores "premium"), R$ 23,00 (Camarão, sabor mais caro). **Pendência de preço do §6.9 anterior está resolvida.**

Adicionais opcionais além do recheio: **Grupo — Adicionais para pastéis** (ver §6.6).

---

### Espetinhos

**Mesma decisão de modelagem: 1 produto "Espetinho" com 23 variações de sabor, cada uma com preço próprio — confirmado no cardápio real.**

| Variação (sabor) | Preço |
|---|---|
| Almôndega c/ bacon | R$ 13,00 |
| Carne de porco | R$ 13,00 |
| Carne de vaca | R$ 13,00 |
| Contrafilé | R$ 13,00 |
| Coração | R$ 13,00 |
| Filé de tilápia | R$ 13,00 |
| Franbacon (frango com bacon) | R$ 13,00 |
| Kafta de frango | R$ 13,00 |
| Kafta de peixe | R$ 13,00 |
| Kafta de vaca | R$ 13,00 |
| Kafta de kibe | R$ 13,00 |
| Linguiça c/ pimenta | R$ 13,00 |
| Linguiça sem pimenta | R$ 13,00 |
| Panceta | R$ 13,00 |
| Cupim | R$ 13,00 |
| Filé mignon c/ bacon | R$ 14,00 |
| Queijo | R$ 13,50 |
| Queijo c/ azeitona | R$ 13,50 |
| Queijo c/ bacon | R$ 13,50 |
| Queijo c/ damasco | R$ 13,50 |
| Queijo com goiabada | R$ 13,50 |
| Tulipa | R$ 13,50 |
| Picanha | R$ 15,00 |

**Confirmado: preço varia por sabor, em 4 faixas** — R$ 13,00 (15 sabores), R$ 13,50 (6 sabores, todos à base de queijo + tulipa), R$ 14,00 (filé mignon c/ bacon), R$ 15,00 (Picanha, o mais caro). A variação de preço é mais estreita do que a equipe havia estimado na versão 0.1 deste documento (a hipótese de "faixa de proteína nobre" com salto maior de preço não se confirmou — o spread real é de R$ 2,00 entre o mais barato e o mais caro). **Pendência de preço do §6.9 anterior está resolvida.**

**Nota operacional (ligada ao Documento 01 §14):** a placa do cardápio real do Chico já anuncia "Espetinhos prontos para assar" com horário de atendimento próprio (segunda a sexta 8h–17h, sábado 8h–14h) e WhatsApp de pedido dedicado — isso é uma informação de operação (possivelmente um horário diferente do restante do cardápio) que precisa ser validada com o Chico antes de assumir que o mesmo horário de funcionamento vale para o truck inteiro (ver pendência nova em §6.9).

---

### Bebidas

Reorganizado com a estrutura real do cardápio do Chico (mais granular do que a suposição inicial):

**Cerveja — Lata**

| Item | Preço |
|---|---|
| Amstel | R$ 6,50 |
| Brahma | R$ 6,50 |
| Original | R$ 7,00 |
| Kaiser | R$ 6,00 |
| Skol | R$ 6,50 |
| Antarctica | R$ 6,50 |
| Brahma Zero (sem álcool) | R$ 7,00 |

**Cerveja — Garrafa**

| Item | Preço |
|---|---|
| Brahma 600ml | R$ 13,00 |
| Heineken 600ml | R$ 16,50 |
| Amstel 600ml | R$ 13,00 |
| Antarctica 600ml | R$ 13,00 |
| Skol 600ml | R$ 13,00 |
| Original 600ml | **Preço ilegível na foto — pendência** |

**Cerveja — Long Neck**

| Item | Preço |
|---|---|
| Heineken 330ml | R$ 12,50 |
| Stella 330ml | R$ 13,50 |
| Ice | R$ 12,00 (volume não especificado na placa — pendência de confirmar se é 275ml padrão) |

**Bebidas em dose (100ml)**

| Item | Preço |
|---|---|
| Cachaça | R$ 4,00 |
| Campari | R$ 13,00 |
| Catuaba | R$ 7,00 |
| Dreher | R$ 7,00 |
| Jurubeba | R$ 7,00 |
| Velho Barreiro | R$ 7,00 |

**Sucos, água e refrigerantes**

| Item | Preço |
|---|---|
| Natural de laranja 500ml | R$ 12,00 |
| Del Valle lata | R$ 6,50 |
| Água mineral 500ml | R$ 4,00 |
| Água c/ gás 500ml | R$ 4,00 |
| Refrigerante lata | R$ 6,50 |
| Refrigerante 600ml | R$ 8,50 |
| Refrigerante 1 litro | R$ 11,00 |
| Refrigerante 2 litros | R$ 15,00 |

**Energéticos**

| Item | Preço |
|---|---|
| Monster 473ml | R$ 14,00 |
| Extra Power 473ml | R$ 12,00 |
| Red Bull 473ml | **Preço ilegível na foto — pendência** |

**Complementos**

| Item | Preço |
|---|---|
| Gelo e limão | R$ 2,50 |

A categoria "Complementos" que ficava ambígua na versão 0.1 deste documento **está resolvida**: é o item "Gelo e limão", vendido como acompanhamento das doses.

**Risco confirmado, ainda pendente de decisão (ligado ao Documento 01 §14):** o cardápio tem 2 subgrupos de cerveja (lata + garrafa + long neck) e 6 bebidas em dose — a necessidade de tela de confirmação de maioridade continua como decisão a tomar com o Chico, agora com a certeza de que é um catálogo de bebida alcoólica real e variado, não hipotético.

---

## 6.5 Regras de modelagem aplicadas

**Regra central: nunca cadastrar dois produtos separados quando a diferença pode ser tratada como variação.**

Aplicações concretas neste inventário, agora com preço real confirmado:

- **Pastéis (16 sabores → 1 produto + variação de sabor, preço variável em 3 faixas).**
- **Espetinhos (23 sabores → 1 produto + variação de sabor, preço variável em 4 faixas).**
- **Truckão / Truck Premium / Truckinho / Truck Kids — tradicional ou artesanal.** Confirmado: os 4 produtos têm essa variação, cada combinação com preço próprio (não é um adicional de preço fixo somado — é a variação que define o preço base). **Truck Vegetariano é a exceção confirmada — produto único, sem variação de hambúrguer** (não leva carne).

**Itens que estavam pendentes na v0.1 e agora estão resolvidos:**
- ✅ Variação tradicional/artesanal se aplica a Truckão, Truck Premium, Truckinho e Truck Kids — confirmado.
- ✅ Truck Vegetariano não tem essa variação — confirmado (produto de preço único, R$ 24,00).
- ✅ Preço de cada sabor de Pastel e Espetinho — confirmado (tabelas acima).
- ✅ Composição exata de todos os 5 lanches — confirmada via descrição do cardápio real.

**Itens que continuam pendentes (ver §6.9):**
- Preço de Cerveja Original 600ml e Red Bull 473ml (foto com trecho ilegível).
- Se o grupo de adicionais para lanches se aplica integralmente ao Truck Kids (porção infantil) e ao Truck Vegetariano, ou se algum item deveria ficar oculto por padrão nesses dois.
- Volume do item "Ice" (long neck).
- Fotografia dos produtos prontos (nenhuma disponível ainda — as 4 fotos recebidas são do cardápio impresso, não dos pratos).

---

## 6.6 Grupos reutilizáveis (confirmados com preço real)

**Grupo — Tipo de hambúrguer** (variação obrigatória de preço variável, aplicável a Truckão, Truck Premium, Truckinho, Truck Kids)
- Tradicional
- Artesanal

**Grupo — Adicionais para lanches**

| Adicional | Preço |
|---|---|
| Bacon | R$ 4,00 |
| Batata palha | R$ 2,50 |
| Catupiry | R$ 5,00 |
| Cheddar | R$ 4,50 |
| Hambúrguer artesanal (extra) | R$ 7,00 |
| Hambúrguer tradicional (extra) | R$ 5,00 |
| Milho | R$ 3,00 |
| Mussarela | R$ 4,00 |
| Ovo | R$ 3,00 |
| Presunto | R$ 3,00 |
| Salsicha | R$ 3,00 |

**Grupo — Adicionais para sanduíches**

| Adicional | Preço |
|---|---|
| Cebola | R$ 2,00 |
| Mussarela | R$ 4,00 |
| Presunto | R$ 4,00 |
| Bife de filé mignon (extra) | R$ 25,00 |
| Ovo | R$ 2,00 |
| Queijo | R$ 4,00 |
| Bacon | R$ 4,00 |
| Bife de lombo (extra) | R$ 20,00 |

**Grupo — Adicionais para pastéis**

| Adicional | Preço |
|---|---|
| Queijo | R$ 4,00 |
| Catupiry | R$ 5,00 |
| Cheddar | R$ 5,00 |
| Bacon | R$ 5,00 |
| Palmito | R$ 5,00 |
| Milho verde | R$ 3,00 |
| Azeitona | R$ 4,00 |
| Nutella | R$ 6,00 |

**Confirmações que ainda precisam do Chico:**
- Limite de quantidade por adicional (pode pedir "bacon" 2x?).
- Se algum adicional muda o tempo de preparo de forma relevante (ex.: hambúrguer extra).
- Se algum adicional tem disponibilidade própria, independente do produto principal.
- Se o "Bife de filé mignon" e "Bife de lombo" como adicional do sanduíche fazem sentido em qualquer combinação (ex.: alguém pedir o sanduíche de lombo suíno com bife de filé mignon extra) ou se essa combinação deveria ser bloqueada — comportamento incomum, mas o preço alto desses dois adicionais (R$ 25 e R$ 20) sugere que são "dobras" pensadas para o próprio sanduíche correspondente, não um mix livre.

---

## 6.7 Tratamento de descrições

Com a composição real confirmada, o padrão de escrita (evitar caixa alta, abreviação, ingrediente sem pontuação) já pode ser aplicado ao conteúdo verdadeiro:

| Produto | Descrição curta proposta |
|---|---|
| Truckão | Hambúrguer duplo, com bacon, ovo, salsicha e presunto — o mais robusto da casa. |
| Truck Premium | Hambúrguer completo com bacon, ovo e presunto. |
| Truckinho | Versão mais enxuta do Truck Premium, com presunto e mussarela. |
| Truck Kids | Porção simples, pensada para o público infantil — pão, hambúrguer, mussarela e maionese. |
| Truck Vegetariano | Sem carne — pão, ovo, mussarela e cheddar. |
| Filé mignon especial | Pão francês com filé mignon, mussarela, ovo, tomate e alface. |
| Lombo suíno | Pão francês com lombo suíno, mussarela, ovo, tomate e alface. |
| Pastel | Escolha o recheio — massa crocante, feita na hora. |
| Espetinho | Escolha o sabor e o ponto — espetinho feito na hora. |

Descrições completas seguem exatamente as composições listadas em §6.4 — já prontas para cadastro, sem depender de nova validação de ingrediente (só a composição do grupo de adicionais aplicável, ver pendência em §6.5).

---

## 6.8 Tratamento das fotografias

**Sem alteração em relação à v0.1 — continua pendente.** As 4 fotos recebidas nesta rodada são do **cardápio impresso** (texto e preço), não dos produtos prontos. Todo o cardápio (30+ itens/variações) segue como "foto ausente" para fins de loja digital.

**Recomendação mantida:** não é necessário fotografar as 16 variações de Pastel nem as 23 de Espetinho individualmente — 1 foto de referência por produto (Pastel, Espetinho) cobre a variação de sabor, com eventual foto adicional só para os sabores de destaque (ex.: Picanha, Camarão) se o Chico quiser reforçar visualmente os itens de maior valor.

---

## 6.9 Pendências identificadas (atualizado — maioria resolvida nesta rodada)

| Item | Status | Pergunta a fazer | Responsável |
|---|---|---|---|
| Preço de todos os produtos | ✅ **Resolvido** (cardápio real) | — | — |
| Variação tradicional/artesanal nos 4 lanches | ✅ **Resolvido** | — | — |
| Composição do Truck Vegetariano/Kids | ✅ **Resolvido** | — | — |
| Preço por sabor de Pastel/Espetinho | ✅ **Resolvido** | — | — |
| Categoria "Complementos" | ✅ **Resolvido** (Gelo e limão) | — | — |
| Cerveja Original 600ml | ⏳ Pendente | Preço ilegível na foto — qual o valor? | Chico |
| Red Bull 473ml | ⏳ Pendente | Preço ilegível na foto — qual o valor? | Chico |
| Ice (long neck) | ⏳ Pendente | Qual o volume exato da garrafa? | Chico |
| Grupo de adicionais para Truck Kids/Vegetariano | ⏳ Pendente | O grupo padrão de adicionais de lanches vale integralmente para esses dois, ou algum item deveria ficar restrito? | Chico |
| Horário dos Espetinhos | ⏳ **Novo** — a placa específica de Espetinhos anuncia "segunda a sexta 8h–17h / sábado 8h–14h" e um WhatsApp próprio de pedido | Esse horário é só da produção de espetinhos "prontos para assar" (venda avulsa/atacado), ou vale para o pedido dentro do cardápio do truck também? | Chico |
| Venda de bebida alcoólica | ⏳ Pendente (ver Documento 01 §14) | Precisa de confirmação de maioridade / restrição de horário de entrega? | Chico |
| Fotografias dos produtos | ⏳ Pendente | Quando o material fotográfico pode ser fornecido/produzido? | Chico / Lucas |
| Bife filé mignon / bife lombo como adicional livre | ⏳ Pendente | Esses 2 adicionais valem para qualquer sanduíche, ou só fazem sentido combinados com o próprio produto de origem? | Chico |

---

## 6.10 Entregável final do Documento 02 — checklist

- [x] Estrutura geral do cardápio (5 categorias, ver §6.4)
- [x] Categorias e subcategorias (bebidas reorganizadas com a granularidade real: lata/garrafa/long neck/dose/suco-água-refri/energético/complemento)
- [x] Produtos (30+ itens de menu: 5 Lanches + 2 Sanduíches + 1 produto Pastel com 16 variações + 1 produto Espetinho com 23 variações + ~34 itens de bebida)
- [x] Descrições (curtas propostas; completas já são o dado real do cardápio)
- [x] **Preços** — resolvido para ~95% do cardápio; restam 2 valores ilegíveis na foto (Cerveja Original 600ml, Red Bull 473ml)
- [x] Variações (regras definidas e com preço real — tipo de hambúrguer, sabor de pastel, sabor de espetinho)
- [x] Adicionais (3 grupos, todos com preço real confirmado)
- [ ] Imagens (100% pendente de coleta — nenhuma foto de produto disponível)
- [x] Pendências (consolidadas em §6.9, a maioria já resolvida nesta rodada)
- [x] Perguntas de validação (integradas à tabela de pendências)
- [x] Modelo de cadastro (tabela de campos, §6.3)
- [x] Orientação para futura importação (mantida da v0.1 — estrutura já pronta para planilha/JSON assim que as 2 lacunas de preço e as fotos forem resolvidas)

---

**Próximo passo:** as pendências residuais (§6.9) são muito mais curtas do que na v0.1 — praticamente só 2 preços ilegíveis, 1 dúvida de horário dos espetinhos, a decisão sobre álcool, e a coleta de fotografia. Vale mandar essa lista reduzida direto ao Chico, sem precisar reabrir toda a conversa de preço/composição que já veio resolvida nas fotos.
