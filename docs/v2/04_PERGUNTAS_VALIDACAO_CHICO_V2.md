# PERGUNTAS E DECISÕES PARA VALIDAÇÃO DO PROTÓTIPO — CHICO
## Fast Food e Truck Chico · FATOR Delivery Essential — V2

**Versão:** 2.0 (novo — substitui o PDF `perguntas-validacao-delivery-essential_FATOR.pdf` como fonte viva de acompanhamento)
**Data:** 2026-07-14
**Responsável:** Equipe FATOR — síntese multidisciplinar
**Status:** Documento vivo — atualizar a coluna Status conforme o Chico responde.
**Objetivo:** Rastrear, tópico a tópico, tudo que ainda depende de uma decisão do Chico antes da consolidação do sistema real — com campo de resposta, decisão provisória da FATOR (quando houver) e status. Substitui a nomenclatura "16 perguntas" por **16 tópicos de validação operacional**, já que vários blocos reúnem mais de uma pergunta interna.

> **Nota importante:** nenhum destes 16 tópicos bloqueia o protótipo funcional já publicado — todos foram resolvidos com dado provisório, sinalizado tanto no código (`DADO PROVISÓRIO — validar com o Chico`) quanto nas telas onde aparecem. Eles bloqueiam apenas a consolidação do **sistema real** (backend, publicação comercial definitiva). A estrutura principal do produto já está definida nos Documentos 01-03; as respostas abaixo ajustam os últimos detalhes operacionais.

**Legenda de status:** 🔴 pendente · 🟡 respondido (aguardando decisão FATOR) · 🟢 aprovado · 🔵 provisório (FATOR já decidiu um padrão para o protótipo, mas segue aberto a mudança)

---

| Nº | Tópico | Pergunta | Resposta do Chico | Decisão FATOR / padrão usado no protótipo | Bloqueia | Status |
|---|---|---|---|---|---|---|
| 01 | Operação — equipe | Quantas pessoas vão operar o painel administrativo ao mesmo tempo? | — | Protótipo usa 1 administrador único, sem perfil "Operador" (ver Documento 01 §3) | Sistema real (decide se entra 2º nível de acesso) | 🔴 pendente |
| 02 | Operação — horário | Qual o horário real de funcionamento — dias, horas e pausas? | — | Protótipo usa horário provisório (seg-dom, 18h-23h) só para exibir o selo aberto/fechado | Sistema real | 🔴 pendente |
| 03 | Operação — localização | O truck fica sempre no mesmo ponto, ou muda de lugar em dias diferentes da semana? | — | Protótipo trata retirada com endereço único provisório | Sistema real | 🔴 pendente |
| 04 | Operação — Espetinhos | A placa de Espetinhos anuncia horário próprio (seg-sex 8h–17h/sáb 8h–14h) e WhatsApp de pedido separado — é venda avulsa de espetinho cru pra assar em casa, diferente do pedido pronto do truck? | — | Protótipo trata Espetinho como item normal do cardápio do truck (sem separar operação) | Sistema real (pode virar um catálogo/fluxo à parte) | 🔴 pendente |
| 05 | Operação — tempo de preparo | Qual o tempo médio de preparo, do lanche simples ao pedido grande? | — | Protótipo usa estimativa fixa provisória (30–45 min) | Sistema real | 🔴 pendente |
| 06 | Entrega — bairros e taxa | Quais bairros ele atende de fato, qual a taxa de cada um, existe pedido mínimo? | — | Protótipo usa 3 bairros fictícios com taxa provisória, claramente marcados | Sistema real | 🔴 pendente |
| 07 | Operação — comanda | Quer impressão de comanda para a cozinha já nesta primeira versão? | — | Protótipo já implementa a impressão via `window.print()` (baixo custo, não é feature grande) — decisão FATOR: manter, ele confirma se usa ou não na prática | Não bloqueia nada — já está pronto | 🔵 provisório |
| 08 | Pagamento — formas aceitas | Quais formas de pagamento ele aceita de fato no dia a dia? | — | Protótipo mantém as 4 do Documento 01 (PIX/dinheiro/débito/crédito) | Sistema real | 🔴 pendente |
| 09 | Álcool — maioridade | Quer confirmação de maioridade antes da compra? Existe restrição de horário para entrega de álcool na cidade? | — | Protótipo já implementa um checkbox simples de confirmação (18+) sempre que há bebida alcoólica no carrinho — sem verificação documental, sem afirmação jurídica específica (ver Documento 03, Regra 15) | Sistema real (regra jurídica de fundo) | 🔵 provisório |
| 10 | Cardápio — preço | Qual o preço da Cerveja Original 600ml? (ilegível na foto) | — | Protótipo marca o item com preço `0` e rótulo "preço a confirmar" | Sistema real | 🔴 pendente |
| 11 | Cardápio — preço | Qual o preço do Red Bull 473ml? (ilegível na foto) | — | Mesmo tratamento do item 10 | Sistema real | 🔴 pendente |
| 12 | Cardápio — volume | Qual o volume exato da cerveja "Ice" (long neck)? | — | Protótipo exibe sem volume especificado | Sistema real | 🔴 pendente |
| 13 | Cardápio — adicionais | O grupo de adicionais de lanches vale igual para Truck Kids e Truck Vegetariano, ou algum item deveria sair desses dois? | — | Protótipo aplica o grupo completo a todos os 5 lanches, sem restrição | Sistema real | 🔴 pendente |
| 14 | Cardápio — adicionais | "Bife de filé mignon" (R$25) e "Bife de lombo" (R$20) valem soltos em qualquer sanduíche, ou só combinados ao próprio sanduíche de origem? | — | Protótipo permite livremente em qualquer sanduíche | Sistema real | 🔴 pendente |
| 15 | Identidade visual | Existe logo em vetor, paleta oficial e fotos profissionais dos pratos prontos? *Extra:* o cardápio impresso usa verde pra "tradicional" e amarelo/âmbar pra "artesanal" — isso é intencional (código de cor da marca) ou só uma escolha do gráfico que imprimiu a placa? | — | Protótipo usa lockup tipográfico provisório (não é logo real) + placeholders de foto identificados "Foto em atualização" + reaproveita o código verde/âmbar como assinatura visual — ver `.claude/clientes/chico/DESIGN.md` | Publicação comercial definitiva (não bloqueia protótipo) | 🔵 provisório |
| 16 | Domínio | Qual domínio ele quer usar para a loja? | — | Protótipo publicado em `https://riarleydias.github.io/fator-delivery-chico/` (demonstração, não é o endereço definitivo) | Publicação comercial definitiva | 🔴 pendente |

---

## Como preencher

1. O Chico responde na coluna **Resposta do Chico** (linha por linha, não precisa responder tudo de uma vez).
2. A FATOR atualiza **Decisão FATOR / padrão usado no protótipo** e o **Status** conforme a resposta chega — 🟡 assim que ele responde, 🟢 quando a decisão final é aplicada e confirmada com ele.
3. Itens marcados **🔵 provisório** já têm um padrão funcionando no protótipo — não precisam de resposta urgente, só confirmação de que o padrão está certo.
4. Nenhum destes 16 itens impede a apresentação do protótipo. Eles formam a lista de trabalho entre a aprovação do protótipo e o início do sistema real.

---

**Próximo passo:** apresentar o protótipo publicado ao Chico junto com esta tabela — ele pode validar a experiência primeiro, e ir respondendo os tópicos em paralelo, sem que um dependa do outro.
