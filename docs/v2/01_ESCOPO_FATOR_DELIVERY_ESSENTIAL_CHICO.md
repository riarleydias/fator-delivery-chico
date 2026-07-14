# ESCOPO FECHADO DO FATOR DELIVERY ESSENTIAL — CHICO

**Versão:** 2.0 (substitui a v1 — snapshot da v1 preservado em `v1/`)
**Data:** 2026-07-14
**Responsável:** Equipe FATOR — síntese multidisciplinar (PM, Análise de Negócios, UX, Arquitetura de Informação, Especialista em Delivery, Analista de Operações, Arquitetura de Software, Processos Comerciais)
**Status:** Documento corrente. O protótipo funcional (`entregaveis/clientes/chico/prototipo/`) já foi construído a partir desta versão — ver §0 sobre o que isso muda em relação à v1.
**Objetivo:** Definir, sem ambiguidade, tudo o que entra e tudo o que NÃO entra na primeira implantação do FATOR Delivery Essential. Este documento é o contrato funcional interno — referência única para design, desenvolvimento, testes, proposta comercial e aceite final. Nenhuma funcionalidade fora daqui deve ser incluída informalmente durante o desenvolvimento.

---

## 0. Nota de versão — o que muda da v1 para a v2

A v1 deste documento continha uma leitura excessivamente rígida: "nenhum wireframe deve começar antes da aprovação dos 3 documentos" foi interpretado, na prática, como bloqueio total até resposta do Chico em qualquer detalhe — inclusive os que não têm relação nenhuma com fotografia. O Riarley corrigiu isso. A regra certa é mais específica:

> **As decisões operacionais e a modelagem do cardápio são necessárias para iniciar o wireframe. As fotografias finais dos produtos NÃO bloqueiam o wireframe nem o protótipo funcional inicial** — só bloqueiam a publicação comercial definitiva (o momento em que o Chico começa a receber pedido de verdade).

Isso também corrige uma confusão de linguagem: wireframe, protótipo funcional e produto final são **3 etapas distintas**, não sinônimos:

```text
Decisões operacionais (Documentos 01-03)
→ atualização dos documentos (v2, esta rodada)
→ wireframe de baixa fidelidade
→ validação dos fluxos
→ direção visual (token system, DESIGN.md)
→ protótipo funcional (navegável, dados locais, sem backend)
→ validação com o Chico
→ desenvolvimento do sistema real (backend, banco, pagamento, publicação comercial)
→ implantação comercial
```

O protótipo funcional publicado no GitHub Pages fica na etapa "protótipo funcional" — usa dados provisórios onde falta confirmação (marcados em código e no Documento 04), fotos placeholder identificadas como tal, e uma marca provisória (não existe nenhuma logo, vetor ou raster, do Chico em nenhum lugar até esta data — o placeholder é um lockup tipográfico do nome, nunca uma logo fabricada por IA fingindo ser real). Nada disso impede a demonstração; impede só a operação comercial de verdade.

---

## 1. Identificação do produto

| Campo | Definição |
|---|---|
| Nome do produto | FATOR Delivery Essential |
| Versão | Essential (primeiro nível dos três planejados: Essential → Professional → Enterprise) |
| Cliente inicial / implantação de validação | Fast Food e Truck Chico |
| Objetivo da implantação | Substituir o atendimento manual via WhatsApp/Instagram por uma loja digital própria, com identidade do Chico, e usar essa implantação real para validar o produto FATOR Delivery antes de replicá-lo em outros clientes do setor alimentício. |
| Público-alvo | (a) Clientes finais do Chico — pessoas que hoje pedem por WhatsApp depois de ver o cardápio no Instagram; (b) o próprio Chico (dono/operador), como administrador único da loja. |
| Problema principal | O atendimento manual por WhatsApp atende um cliente por vez, depende de digitação de pedido em texto livre (risco de erro/omissão), não calcula valor automaticamente conforme o cliente personaliza o produto, e não organiza fila de preparo nem histórico. O cardápio em imagem no Instagram não permite escolher variação, adicional ou observação — só mostra o que existe. |
| Resultado esperado | O cliente final consegue montar e concluir um pedido sozinho, do início ao fim, sem depender de uma conversa em tempo real com um atendente. O Chico recebe o pedido já estruturado (itens, valores, endereço, forma de pagamento) em um painel, sem precisar copiar ou reescrever informação de uma conversa de WhatsApp. |

---

## 2. Visão geral da solução

**O que é:** uma loja digital exclusiva do Chico — acessada por link (compartilhável no Instagram, no status do WhatsApp, por QR code no próprio truck) — onde o cliente navega pelo cardápio, monta o pedido, escolhe entrega ou retirada, escolhe forma de pagamento e confirma. Mobile-first, com a identidade visual do Chico, não um formulário genérico.

**O que substitui:** o fluxo atual — ver o post no Instagram → mandar mensagem no WhatsApp → descrever o pedido em texto → aguardar resposta do atendente → confirmar endereço e forma de pagamento em mais mensagens → aguardar confirmação final. Cada etapa depende de alguém do outro lado digitando de volta.

**O que organiza:** os pedidos passam a chegar já estruturados e padronizados em um único painel — sem depender da memória ou da disponibilidade de quem está atendendo o WhatsApp no momento.

**Como o cliente final vai usar:** acessa o link da loja → navega pelo cardápio por categoria → abre um produto → escolhe variações e adicionais → adiciona ao carrinho → revisa → informa nome e telefone → escolhe entrega (com endereço) ou retirada → escolhe forma de pagamento → confirma → acompanha o status numa página própria, sem precisar ficar perguntando "já saiu?" pelo WhatsApp.

**Como o Chico vai usar:** abre o painel (celular ou computador) → vê o pedido novo assim que ele chega → confirma → atualiza o status conforme prepara → marca como pronto/saiu para entrega → conclui. Separadamente, edita o cardápio (preço, disponibilidade, foto) quando precisar, sem depender de ninguém da FATOR para isso.

**Diferença em relação ao pedido manual pelo WhatsApp:** elimina a etapa de "descrever tudo em texto e esperar resposta". O cliente monta sozinho, o valor é calculado automaticamente a cada escolha, e não há risco de mal-entendido de digitação (ex.: "Truck Premium sem cebola, com bacon extra" virar pedido errado por causa de uma mensagem de voz mal entendida).

**Diferença em relação a um cardápio genérico (PDF, imagem, link solto):** o cardápio genérico é uma tabela de preços — não tem carrinho, não calcula total, não sabe se o bairro é atendido, não guarda o pedido em lugar nenhum. O FATOR Delivery Essential é uma loja funcional: o cliente sai de lá com um pedido confirmado, não com uma lista de itens que ainda precisa mandar por mensagem.

---

## 3. Perfis de usuário

### Cliente final
Pessoa que acessa a loja e realiza o pedido. Não precisa de conta prévia — se identifica no momento do checkout (ver seção 10).

### Administrador do estabelecimento
O Chico (ou quem ele designar). Responsável por: receber pedidos, alterar status, atualizar preços, alterar disponibilidade, configurar horários, configurar bairros/taxas, administrar produtos e categorias. Acesso total ao painel.

### Operador
**Decisão recomendada: NÃO incluir um perfil "Operador" separado no Essential.**
- **O que seria:** um segundo nível de acesso, com permissões reduzidas (ex.: só ver/atualizar status de pedido, sem editar preço ou cardápio).
- **Por que não incluir agora:** um food truck como o Chico opera tipicamente com 1–2 pessoas na operação direta (contagem a confirmar — ver pendência §23). Criar um segundo perfil implica tela de gestão de permissões, login separado e regras de acesso — complexidade real sem necessidade comprovada neste estágio.
- **Qual problema isso evita:** superdimensionar o painel administrativo com uma feature de controle de equipe que a Enterprise/Professional resolvem melhor (múltiplos usuários, múltiplos pontos de venda).
- **Como evolui:** se o Chico confirmar que mais de uma pessoa vai operar o painel simultaneamente com necessidades diferentes, isso vira prioridade de descoberta para o Professional. Por ora, o administrador único cobre a operação.

---

## 4. Jornada principal do cliente

```text
Acessar a loja
→ visualizar status do estabelecimento
→ navegar por categorias
→ abrir produto
→ selecionar variações
→ selecionar adicionais
→ definir quantidade
→ adicionar observação
→ adicionar ao carrinho
→ revisar pedido
→ identificar-se
→ escolher entrega ou retirada
→ informar endereço
→ escolher pagamento
→ revisar pedido
→ confirmar
→ acompanhar status
```

**Explicação de cada etapa:**

1. **Acessar a loja** — o cliente chega pelo link compartilhado (Instagram bio, status de WhatsApp, QR code físico no truck). Não há app para baixar.
2. **Visualizar status** — antes de qualquer navegação, o cliente já sabe se o Chico está aberto, fechado ou em pausa — evita montar um pedido inteiro para descobrir no fim que não pode finalizar.
3. **Navegar por categorias** — Lanches, Sanduíches, Pastéis, Espetinhos, Bebidas (ver Documento 02 para a modelagem completa).
4. **Abrir produto** — vê foto, descrição, preço base e as opções de personalização.
5. **Selecionar variações** — ex.: no Truck Premium, escolher hambúrguer tradicional ou artesanal (variação obrigatória, ver Documento 02 §6.5).
6. **Selecionar adicionais** — ex.: bacon extra, ovo, queijo — dentro do grupo de adicionais aplicável ao produto.
7. **Definir quantidade** — quantas unidades daquele produto, já com aquela combinação de variação/adicional.
8. **Adicionar observação** — campo livre curto (ex.: "sem cebola", "ponto da carne bem passado") — texto livre, sem opções pré-definidas nesta versão.
9. **Adicionar ao carrinho** — o subtotal do item é calculado e somado ao carrinho.
10. **Revisar pedido** — o cliente vê tudo que já escolheu antes de prosseguir, pode editar quantidade ou remover item.
11. **Identificar-se** — nome e telefone (ver seção 10 — decisão de Opção A vs. B).
12. **Escolher entrega ou retirada** — decide o modo de recebimento.
13. **Informar endereço** — só se escolheu entrega; o sistema calcula a taxa pelo bairro informado.
14. **Escolher pagamento** — PIX, dinheiro, cartão de crédito ou débito na entrega/retirada (ver seção 14).
15. **Revisar pedido** — tela final de conferência: itens, endereço, pagamento, total — última chance de corrigir algo antes de confirmar.
16. **Confirmar** — o pedido é criado e entra no painel do Chico.
17. **Acompanhar status** — o cliente vê uma página própria com o andamento do pedido (recebido → confirmado → em preparo → pronto/saiu para entrega → concluído), sem precisar perguntar por mensagem.

---

## 5. Jornada principal do administrador

**Fluxo de atendimento de pedido:**

```text
Entrar no painel
→ visualizar pedidos
→ abrir pedido
→ confirmar ou cancelar
→ alterar status
→ concluir atendimento
```

O Chico entra no painel, vê a lista de pedidos novos (idealmente com alerta sonoro/visual), abre o pedido para conferir os detalhes, confirma que vai atender (ou cancela, se por algum motivo não puder — ex.: item esgotado que ainda não tinha marcado como indisponível), avança o status conforme prepara e entrega ou libera para retirada, e conclui quando o cliente já recebeu o pedido.

**Fluxo de manutenção de cardápio:**

```text
Entrar no painel
→ acessar cardápio
→ editar categoria
→ editar produto
→ alterar preço
→ alterar disponibilidade
```

O Chico entra no painel, acessa a área de cardápio, e consegue sozinho — sem depender da FATOR — ajustar categorias, editar um produto (preço, foto, descrição, disponibilidade), e marcar algo como esgotado/indisponível quando acabar o insumo do dia.

---

## 6. Escopo funcional da loja digital

| Elemento | Objetivo | Comportamento / estado normal | Estado de erro | Estado vazio | Mobile | Desktop |
|---|---|---|---|---|---|---|
| Cabeçalho | Ancorar identidade e navegação | Fixo no topo, logo + nome + acesso ao carrinho sempre visíveis | — | — | Compacto, ícone de menu se necessário | Expandido, navegação horizontal |
| Logotipo | Reforçar que é a loja oficial do Chico | Sempre visível no cabeçalho | Se ainda não houver logo em vetor, usar nome tipografado (ver pendência §23) | — | Reduzido | Tamanho pleno |
| Nome da loja | Identificação clara | Texto ao lado/abaixo do logo | — | — | — | — |
| Status aberto/fechado | Evitar frustração de montar pedido sem poder concluir | Selo textual visível antes de qualquer navegação | — | — | Selo compacto no topo | Selo no cabeçalho |
| Horário | Informar quando volta a abrir | Mostrado junto ao status, especialmente quando fechado | — | — | — | — |
| Tempo estimado | Gerenciar expectativa de espera | Texto configurável pelo admin (ex.: "30–45 min") | — | Se não configurado, ocultar (não mostrar "0 min") | — | — |
| Retirada | Indicar modalidade disponível | Selo/ícone visível no topo se ativa | — | Ocultar opção se desativada nas configurações | — | — |
| Entrega | Indicar modalidade disponível | Selo/ícone visível no topo se ativa | — | Ocultar opção se desativada, ou indicar "somente retirada hoje" | — | — |
| Busca | Achar produto rápido sem rolar tudo | Campo de texto simples, busca por nome (ver Documento 03 §7.2.2) | — | "Nenhum resultado para [termo]" | Ícone que expande campo | Campo sempre visível |
| Categorias | Organizar navegação do cardápio | Lista/abas: Lanches, Sanduíches, Pastéis, Espetinhos, Bebidas | — | Categoria sem produto ativo fica oculta, não aparece vazia | Rolagem horizontal de abas | Menu lateral ou abas fixas |
| Banners | Destacar promoção pontual — **escopo mínimo deliberado** | Um único banner configurável pelo admin (imagem + link opcional), sem rotação automática nem agendamento nesta versão | Se a imagem falhar ao carregar, ocultar o banner (nunca quebrar o layout) | Se não configurado, seção não aparece | Full-width no topo | Full-width, altura menor |
| Destaques | Guiar para os produtos mais vendidos/de maior margem | Seção fixa com produtos marcados como "destaque" pelo admin | — | Se nenhum produto marcado, seção não aparece | Carrossel horizontal | Grade |
| Produtos | Núcleo do cardápio | Cards com foto, nome, preço, botão de adicionar | Produto sem foto usa espaço reservado neutro (nunca imagem quebrada) | — | Grade 1–2 colunas | Grade 3–4 colunas |
| Carrinho | Permitir revisão/edição antes de finalizar | Ícone com contador no cabeçalho, abre painel/tela de itens | Item removido do cardápio enquanto estava no carrinho → aviso explícito (ver seção 9) | "Seu carrinho está vazio" com CTA para o cardápio | Ocupa a tela inteira ao abrir | Painel lateral |
| Conta do cliente | Permitir repetir pedido e ver histórico simples | Acesso via nome/telefone já identificado (ver seção 10) | — | "Você ainda não fez nenhum pedido" | — | — |
| Localização | Ajudar o cliente a saber onde fica o truck (retirada) | Endereço em texto + link para mapa externo (não é mapa embutido nesta versão) | — | — | — | — |
| Contato | Canal alternativo de dúvida | Botão de WhatsApp direto, sempre visível/flutuante | — | — | Botão flutuante fixo | Botão no rodapé/cabeçalho |
| Institucional básico | Transmitir confiança (quem é o Chico) | Texto curto + fotos reais do truck/produtos | — | — | — | — |

---

## 7. Escopo do cardápio digital

O cardápio digital é modelado em profundidade no **Documento 02** (Inventário e Modelagem do Cardápio). Aqui fica o escopo funcional — o que o sistema precisa suportar estruturalmente:

- **Categorias e subcategorias:** Lanches (com subcategoria informal por "linha" — Truckão/Premium/Truckinho/Kids/Vegetariano), Sanduíches no pão francês, Pastéis, Espetinhos, Bebidas (com agrupamento lógico interno — cervejas, doses, refrigerantes, água, sucos, energéticos, complementos).
- **Produtos:** cada item do cardápio é um registro único, com campos padronizados (ver Documento 02 §6.3).
- **Preço:** preço base fixo por produto; variações podem ou não alterar o preço (a definir por produto, ver Documento 02 §6.5).
- **Descrição:** curta (para o card do cardápio) e completa (para a tela de detalhe do produto).
- **Ingredientes:** listados na descrição completa — relevante para alergia/restrição alimentar (ex.: cliente vegetariano precisa saber que "Truck Vegetariano" não leva bacon nem outro adicional de origem animal por padrão).
- **Imagens:** uma foto principal por produto (ver tratamento de imagem no Documento 02 §6.8).
- **Disponibilidade:** produto pode ser marcado indisponível/esgotado sem precisar ser excluído (mantém histórico e evita recriar cadastro todo dia).
- **Destaque:** marcação simples para aparecer na seção de destaques da loja.
- **Variações:** grupo de opções onde o cliente escolhe exatamente uma (ex.: tradicional ou artesanal).
- **Adicionais:** grupo de opções onde o cliente pode escolher zero ou mais, respeitando limite mínimo/máximo quando configurado.
- **Observações:** campo de texto livre por item do carrinho.
- **Quantidade:** por item, incrementável/decrementável.
- **Ordenação:** produtos dentro de uma categoria seguem uma ordem definida pelo admin (não alfabética automática — o Chico decide o que aparece primeiro).
- **Pesquisa:** busca simples por nome do produto (ver Documento 03 §7.2.2 — sem busca por ingrediente nesta versão, risco de retorno confuso sem curadoria de tags).

---

## 8. Escopo do produto individual

Cada produto do cardápio deve prever, como estrutura de dados e de tela:

- Nome
- Descrição (curta + completa)
- Fotografia
- Preço base
- Variação obrigatória (quando aplicável)
- Variação opcional (quando aplicável)
- Adicionais (grupo aplicável, quando existir)
- Limite mínimo de adicionais (quando existir)
- Limite máximo de adicionais (quando existir)
- Quantidade
- Observação (texto livre)
- Disponibilidade
- Subtotal atualizado em tempo real conforme o cliente personaliza

**Exemplos reais do Chico, com preço já confirmado pelo cardápio físico recebido em 2026-07-14 (ver modelagem completa no Documento 02):**

- **Truckão** — variação obrigatória tradicional (R$ 27,00) ou artesanal (R$ 34,00), grupo de adicionais para lanches.
- **Truck Premium** — variação obrigatória tradicional (R$ 21,00) ou artesanal (R$ 24,00) + grupo de adicionais para lanches.
- **Truckinho** — mesma variação, tradicional (R$ 18,00) ou artesanal (R$ 20,00).
- **Truck Kids** — mesma variação, tradicional (R$ 12,00) ou artesanal (R$ 14,00); ainda pendente confirmar se todo o grupo de adicionais de lanches se aplica a uma porção infantil (ver Documento 02 §6.9).
- **Truck Vegetariano** — produto único, sem variação de hambúrguer (não leva carne), preço fixo R$ 24,00; ainda pendente confirmar se algum adicional de origem animal deveria ficar oculto por padrão.
- **Pastéis** (16 sabores, de carne a chocolate) — variação obrigatória de sabor sobre um produto "Pastel", com preço variando em 3 faixas confirmadas (R$ 18/21/23) — ver regra de modelagem e tabela completa, Documento 02 §6.4/§6.5.
- **Sanduíches no pão francês** (filé mignon especial R$ 36,00, lombo suíno R$ 32,00) — produtos com grupo de adicionais próprio (cebola, mussarela, presunto, ovo, queijo, bacon, e os extras "bife" de cada proteína).
- **Espetinhos** (23 sabores) — variação obrigatória de sabor sobre um produto "Espetinho", preço confirmado em 4 faixas (R$ 13,00 a R$ 15,00 — Picanha é o mais caro, spread real menor do que a equipe havia estimado antes do cardápio chegar).

---

## 9. Escopo do carrinho

- **Persistência:** o carrinho é salvo localmente no navegador do cliente (sem exigir login) por um período configurável — recomendação inicial de 24h, suficiente para o cliente voltar e concluir sem perder o que já montou, sem virar um "carrinho fantasma" abandonado por dias.
- **Edição:** alterar quantidade e observação de qualquer item diretamente no carrinho, sem precisar reabrir o produto.
- **Exclusão:** remover item individualmente.
- **Quantidade:** incremento/decremento por item, refletindo no subtotal.
- **Observações:** editáveis por item, mesmo depois de adicionado.
- **Subtotal:** soma de todos os itens, antes de taxa.
- **Taxa:** aplicada conforme bairro (só para entrega — ver seção 12).
- **Total:** subtotal + taxa.
- **Carrinho vazio:** tela dedicada com CTA de volta ao cardápio, nunca uma tela em branco.
- **Validações:**
  - **Produto indisponível:** se um item do carrinho for marcado como indisponível pelo admin enquanto o cliente ainda não finalizou, o sistema avisa explicitamente e exige a remoção do item antes de prosseguir para o checkout.
  - **Alteração de preço:** se o preço mudar entre o momento em que o item entrou no carrinho e o momento do checkout, o sistema atualiza o valor, informa o cliente da mudança, e exige nova confirmação antes de seguir (nunca cobra o valor antigo silenciosamente, nem finaliza sem o cliente saber que o total mudou).
  - **Estabelecimento fechado:** o cliente pode navegar e montar carrinho mesmo com a loja fechada, mas a finalização é bloqueada com mensagem clara (ver Documento 03, Fluxo 05).

---

## 10. Escopo da identificação do cliente

**Opção A — Cadastro com nome e telefone, sem verificação por código**

- Vantagens: menor complexidade, implantação mais rápida, menor custo, sem dependência de provedor externo de SMS/WhatsApp API.
- Riscos: telefone não verificado (pode ser digitado errado sem o sistema perceber), menor segurança, possível duplicidade de cadastro (mesmo cliente aparecendo como "novo" em pedidos diferentes se digitar o telefone de forma diferente).

**Opção B — Login com código por SMS ou WhatsApp**

- Vantagens: telefone validado de fato, acesso mais seguro, histórico de pedidos mais confiável (menos duplicidade).
- Riscos: dependência de provedor externo (custo por mensagem enviada), maior complexidade de implementação, risco de falha na entrega do código (mensagem não chega, cliente desiste do pedido no meio do fluxo).

**Recomendação da equipe: Opção A para o Essential — Chico.**

1. **O que será feito:** identificação por nome e telefone, sem verificação por código.
2. **Como vai funcionar:** no checkout, o cliente informa nome e telefone; o sistema usa esse telefone como chave para reconhecer pedidos futuros do mesmo cliente (sem exigir senha).
3. **Por que essa escolha foi feita:** o volume inicial do Chico é de um único food truck, sem histórico de fraude ou abuso a mitigar; o custo e a complexidade de um provedor de SMS/WhatsApp API não se justificam no primeiro ciclo, e cada pedido já passa por uma confirmação humana do Chico (ele vê o pedido antes de preparar) — funcionando como uma verificação natural equivalente ao que ele já faz hoje pelo WhatsApp.
4. **Qual problema ela resolve:** permite lançar a primeira versão sem depender de um provedor externo pago, reduzindo tempo e custo de implantação.
5. **Qual complexidade ela evita:** telas de verificação de código, gestão de tentativas/reenvio, tratamento de falha de entrega de SMS.
6. **Como poderá evoluir:** se o volume de pedidos crescer e duplicidade de cadastro virar problema real medido (não hipotético), a Opção B entra como item de prioridade no Professional.

**Reforço de v2, confirmado pelo Riarley:** isso não é uma tela de "login" nem uma "conta" no sentido tradicional — não existe e-mail, senha, recuperação de senha, nem autenticação obrigatória antes de navegar. O cliente navega o cardápio inteiro livremente; só é convidado a se identificar no fechamento do pedido. Os dados (nome, telefone, endereços) ficam associados ao telefone e persistidos no dispositivo (no protótipo, via `localStorage` do navegador) — ao voltar no mesmo aparelho, o sistema pode oferecer reutilizar os dados salvos ("Olá, [nome]. Deseja usar novamente seus dados?"), sem nunca pedir senha. **Nomenclatura de interface obrigatória:** nunca rotular essa etapa como "Login" ou "Cadastro" — usar "Seus dados", "Identificação", "Quem está fazendo o pedido?", "Informe seu telefone" ou "Continuar pedido".

---

## 11. Escopo de endereços

Campos por endereço cadastrado:

- Nome do endereço (ex.: "Casa", "Trabalho" — opcional, texto livre)
- CEP
- Rua
- Número
- Bairro (campo estruturado — é ele que determina a taxa de entrega, ver seção 12)
- Complemento
- Ponto de referência
- Marcação de endereço principal (o mais usado, pré-selecionado em pedidos futuros)
- Edição de endereço salvo
- Exclusão de endereço salvo
- Validação: campos obrigatórios preenchidos, bairro reconhecido pelo sistema
- Bairro não atendido: fluxo específico (ver Documento 03, Fluxo 04)

---

## 12. Escopo de entrega

**Nesta versão, a entrega usa:**

- Taxa fixa por bairro (tabela configurada pelo admin — bairro × valor).
- Área de entrega previamente cadastrada (só bairros na lista são atendidos).
- Entrega disponível ou indisponível (liga/desliga geral, e por bairro).
- Pedido mínimo opcional para entrega (configurável, pode ficar desligado).
- Tempo estimado configurado manualmente pelo admin (não calculado automaticamente).

**Não implementar nesta versão:**

- Cálculo de taxa por quilometragem.
- Cálculo de taxa em tempo real (trânsito, distância dinâmica).
- Geolocalização do motoboy.
- Mapa de rota.
- Distribuição automática de pedidos entre entregadores.

**Risco a registrar (não é bloqueador, mas deve ser validado com o Chico):** por ser um food truck vendendo lanches/espetinhos/pastéis — produtos que perdem qualidade rápido fora do ponto — o raio de entrega e o tempo estimado precisam ser realistas para não gerar reclamação de "comida fria". Isso é uma decisão operacional do Chico (quais bairros ele realmente consegue atender bem), não uma limitação do sistema — mas o Documento não deve assumir um raio sem confirmação (ver pendência §23).

---

## 13. Escopo de retirada

- Retirada no próprio endereço do estabelecimento (ponto fixo do truck, ou ponto variável se ele mudar de local em dias diferentes — a confirmar, ver pendência §23).
- Endereço do local de retirada, exibido claramente.
- Horário estimado de preparo até a retirada.
- Instruções (ex.: "chame no balcão", "toque a buzina do lado de fora").
- Sem taxa de entrega.
- Status específicos do pedido para retirada, diferentes dos de entrega (ver seção 16).

---

## 14. Escopo das formas de pagamento

**Nesta versão, considerar:**

- PIX
- Dinheiro
- Cartão de crédito na entrega/retirada (maquininha física do Chico — não é pagamento online)
- Cartão de débito na entrega/retirada (idem)

**Definir:**

- Necessidade de troco (só aparece quando a forma de pagamento é dinheiro).
- Campo "troco para quanto" quando aplicável.
- Instrução de PIX exibida na tela de confirmação (chave PIX do Chico, texto claro — o sistema não processa o PIX automaticamente nesta versão, é pagamento combinado/informado).
- Confirmação manual do pagamento pelo Chico (ele marca como recebido).
- Informação de forma de pagamento sempre visível no detalhe do pedido, no painel.

**Não implementar pagamento online nesta versão**, salvo decisão expressa após análise — motivo: pagamento online implica gateway, taxas por transação, tela de erro de pagamento recusado, conciliação financeira — complexidade real que não é necessária para o produto cumprir sua função principal (organizar o pedido). Fica como item natural de evolução para o Professional.

**Risco a registrar — venda de bebida alcoólica:** o cardápio do Chico inclui cerveja e bebidas em dose. Isso implica responsabilidade sobre venda a menores de idade e, em alguns municípios, restrição de horário para entrega de álcool. **Isso não é uma feature a construir agora sem definição — é um risco a validar com o Chico** (ver pendência §23): se ele quiser, pode-se prever uma tela de confirmação simples ("Confirmo que sou maior de 18 anos") no checkout quando o carrinho tiver item alcoólico, mas isso só entra no escopo depois de confirmado como necessidade real, não por suposição da equipe.

---

## 15. Escopo do pedido

Todo pedido registra:

- Código do pedido
- Data
- Horário
- Cliente (nome)
- Telefone
- Endereço (se entrega)
- Modalidade: entrega ou retirada
- Itens
- Variações escolhidas por item
- Adicionais escolhidos por item
- Observações por item
- Subtotal
- Taxa de entrega
- Total
- Forma de pagamento
- Troco (se aplicável)
- Status atual
- Histórico de status (com horário de cada mudança)

---

## 16. Estados do pedido

1. Recebido
2. Confirmado
3. Em preparação
4. Pronto para retirada
5. Saiu para entrega
6. Concluído
7. Cancelado

**Regras de transição:**

- **Recebido → Confirmado:** o Chico precisa confirmar manualmente que vai atender o pedido (não é automático — dá a ele a chance de recusar um pedido que não pode cumprir, ex.: item que esgotou entre o cadastro e o pedido).
- **Confirmado → Em preparação → (Pronto para retirada OU Saiu para entrega):** o status "Pronto para retirada" só se aplica a pedidos de retirada; "Saiu para entrega" só se aplica a pedidos de entrega — nunca os dois ao mesmo tempo no mesmo pedido.
- **→ Concluído:** fecha o ciclo, seja após a retirada confirmada ou após a entrega confirmada.
- **→ Cancelado:** pode ocorrer a partir de "Recebido" ou "Confirmado" (ver Documento 03, Fluxo 07, para regra de quem pode cancelar e em qual status).
- **Voltar status:** não permitido nesta versão como ação padrão — evita ambiguidade de histórico. Uma correção teria que ser feita via cancelamento + novo pedido, não "voltar" o status do mesmo pedido. Isso é uma decisão deliberada de simplicidade a validar com o Chico.
- **Registro de horário:** cada mudança de status é registrada com data/hora, compondo o histórico do pedido.
- **Motivo de cancelamento:** obrigatório informar um motivo breve ao cancelar (texto livre ou lista curta pré-definida — a definir).

---

## 17. Escopo do acompanhamento

A página de acompanhamento do cliente mostra:

- Número do pedido
- Itens
- Total
- Forma de pagamento
- Endereço (se entrega)
- Status atual
- Estimativa de tempo
- Botão de contato direto por WhatsApp
- Horário da última atualização de status

**Sem, nesta versão:**

- Mapa
- Rastreamento em tempo real
- Posição do entregador

---

## 18. Escopo do painel administrativo

**Dashboard**
- Pedidos novos, em preparação, prontos, em entrega, concluídos
- Valor total do dia
- Quantidade de pedidos do dia
- Ticket médio simples (valor total do dia ÷ número de pedidos)

**Pedidos**
- Lista de pedidos
- Filtro por status/data
- Detalhe do pedido
- Impressão do pedido (para a cozinha, se o Chico usar comanda impressa)
- Alteração de status
- Cancelamento
- Contato direto com o cliente (WhatsApp)
- Histórico

**Cardápio**
- Categorias
- Produtos
- Preço
- Foto
- Descrição
- Disponibilidade
- Destaque
- Variações
- Adicionais
- Ordenação

**Configurações**
- Horários de funcionamento
- Dias fechados
- Entrega (liga/desliga geral)
- Retirada (liga/desliga geral)
- Bairros atendidos e taxas
- Pedido mínimo
- Tempo estimado
- Formas de pagamento aceitas
- Contato (WhatsApp/telefone)
- Endereço do estabelecimento
- Mensagem exibida quando a loja está fechada

---

## 19. Escopo visual

Princípios obrigatórios:

- Mobile first — a imensa maioria dos clientes vai acessar pelo celular, vindo direto do Instagram/WhatsApp.
- Identidade própria do Chico — não um template genérico de delivery.
- Alta legibilidade — cardápio precisa ser lido rápido, em movimento, muitas vezes com fome e pressa.
- Fotografias reais dos produtos — nunca ilustração genérica ou imagem de banco de imagens que não é o produto real.
- Navegação simples — poucos toques até o carrinho.
- Aparência de aplicativo — reforçar a sensação "estou no app oficial do Chico", não "estou preenchendo um formulário".
- Poucos elementos por tela — evitar poluição visual, especialmente no detalhe do produto.
- Botões claros — ação de "adicionar ao carrinho" e "finalizar pedido" sempre óbvias.
- Foco no produto — a foto e o nome do prato são o protagonista visual, não o layout.
- Sem estética genérica de IA (gradientes roxo/azul padrão, ícones 3D flutuantes, glassmorphism default).
- Sem excesso de efeito (nada de animação que atrase a decisão de compra).
- Sem cópia direta de iFood, Anota AI, Rappi ou concorrentes — a loja precisa parecer do Chico, não "mais uma dessas".

**Pendência real:** não há ainda logo em vetor, paleta de cor oficial, fontes ou fotos profissionais do Chico neste material — o design visual definitivo só pode ser produzido depois da coleta de identidade (ver seção 8 do prompt-mestre / lista de material a solicitar). Este documento não fixa cor, fonte ou logo — isso é etapa posterior, fora do escopo destes 3 documentos.

---

## 20. Escopo técnico não funcional

| Requisito | Definição para o Essential |
|---|---|
| Desempenho | Carregamento rápido em conexão móvel comum (3G/4G); imagens otimizadas para peso web |
| Responsividade | Funcional em qualquer tamanho de tela, mobile e desktop, sem quebra de layout |
| Segurança | Dados do cliente e do pedido protegidos; painel administrativo com login e senha, não acessível publicamente |
| Privacidade | Dados de nome/telefone/endereço tratados como dados pessoais (LGPD) — coletados só para viabilizar o pedido, sem uso ou compartilhamento além disso nesta versão |
| Estabilidade | Sistema não pode cair durante horário de pico de pedidos |
| Acessibilidade | Nível básico — contraste adequado, textos legíveis, área de toque adequada para botões no mobile |
| Armazenamento | Dados de pedidos, cardápio e clientes armazenados de forma persistente (não voláteis) |
| Backup | Rotina de backup do banco de dados — a definir a periodicidade na fase técnica |
| Navegadores | Compatível com os navegadores mobile/desktop mais usados atualmente (Chrome, Safari) |
| Dispositivos | Celular (prioridade), tablet, computador |
| Publicação | Loja publicada em domínio próprio ou subdomínio, acessível publicamente |
| Domínio | A definir com o Chico (ver pendência §23) |
| Logs | Registro básico de erros para diagnóstico técnico |
| Erros | Mensagens de erro sempre em linguagem simples para o cliente final (ver Documento 03 §7.6) |

---

## 21. Itens expressamente fora do escopo

Registrados aqui para impedir inclusão informal durante o desenvolvimento:

- Aplicativo nativo (iOS/Android) — a loja é web, acessível por link.
- Painel de motoboy.
- GPS / rastreamento em tempo real.
- ERP.
- Controle de estoque.
- Controle de insumos.
- Ficha técnica de produção.
- Múltiplas unidades / múltiplos estabelecimentos.
- Franquias.
- Pagamento online (gateway).
- Cashback.
- Programa de pontos.
- Clube de assinatura.
- Cupom avançado (regras condicionais complexas).
- Automação de marketing.
- Recuperação automática de carrinho abandonado.
- KDS (Kitchen Display System).
- Controle de cozinha além do status do pedido.
- QR Code de mesa (o Chico não opera com mesas/atendimento local nesta modalidade).
- Multiempresa.
- Modelo de assinatura SaaS (nesta implantação — o produto em si é pensado para virar SaaS no futuro, mas essa camada comercial não é parte do escopo funcional do Chico).
- Inteligência artificial.
- Recomendação automática de produtos.

---

## 22. Critérios de aceite

O FATOR Delivery Essential — Chico será considerado concluído quando:

1. O cliente final consegue concluir um pedido de ponta a ponta (do cardápio à confirmação) sem assistência humana.
2. O pedido entra corretamente no painel administrativo, com todos os dados íntegros.
3. Os valores (subtotal, taxa, total) são calculados corretamente em qualquer combinação de produto/variação/adicional.
4. A taxa por bairro funciona corretamente para os bairros cadastrados.
5. Um produto marcado indisponível não pode ser comprado.
6. O estabelecimento fechado bloqueia a finalização do pedido, mas não a navegação.
7. O administrador consegue alterar o status do pedido em todas as transições válidas.
8. O cliente consegue acompanhar o status do próprio pedido sem precisar perguntar por WhatsApp.
9. O painel funciona corretamente tanto no celular quanto no computador.
10. Os dados (cardápio, pedidos, cliente) permanecem íntegros após atualização/recarregamento da página.
11. Nenhum item da lista de "fora do escopo" (seção 21) está presente, mesmo parcialmente.

---

## 23. Pendências para validação com o Chico

**A partir da v2, a lista viva e rastreável (com campo de resposta, decisão FATOR e status) está no `04_PERGUNTAS_VALIDACAO_CHICO_V2.md`.** A lista abaixo é mantida aqui por rastreabilidade histórica da v1, com os itens já resolvidos marcados. **Nenhum destes itens bloqueia o protótipo funcional** — todos foram tratados com dado provisório sinalizado no código; eles bloqueiam só a publicação comercial definitiva.

1. Quantas pessoas vão operar o painel administrativo? (define se "Operador" precisa entrar como perfil já no Essential — seção 3)
2. Horário de funcionamento, dias fechados e eventuais pausas (ex.: fecha para reabastecer em determinado horário)?
3. O truck opera sempre no mesmo ponto físico, ou muda de local em dias diferentes da semana? (afeta a seção 13 — retirada)
4. Quais bairros ele realmente consegue atender com entrega, e qual taxa cobrar em cada um? Existe pedido mínimo?
5. Tempo médio de preparo por tipo de pedido (lanche simples vs. combo grande), para configurar a estimativa exibida ao cliente?
6. Quais formas de pagamento ele de fato aceita hoje na prática (todas as 4 listadas, ou alguma não)?
7. Ele quer alguma validação de idade para venda de bebida alcoólica (cerveja/doses)? Há alguma restrição de horário praticada na cidade para entrega de álcool?
8. Existe logo em vetor, paleta de cor e fotos profissionais dos produtos, ou isso precisa ser produzido do zero?
9. Qual domínio ele quer usar para a loja?
10. ~~Confirmar se "Truck Premium" e produtos similares realmente têm variação obrigatória tradicional/artesanal~~ — **RESOLVIDO em 2026-07-14** (cardápio físico real recebido): Truckão, Truck Premium, Truckinho e Truck Kids têm a variação, com preço próprio por combinação; Truck Vegetariano é produto único, sem essa variação. Ver Documento 02 §6.4/§6.5.
11. ~~Confirmar preços reais de cada item~~ — **RESOLVIDO em ~95%** (mesmo cardápio real). Restam só 2 valores ilegíveis na foto recebida (Cerveja Original 600ml, Red Bull 473ml) — ver Documento 02 §6.9.
12. Confirmar se ele quer impressão de comanda para a cozinha nesta primeira versão, ou se isso pode ficar de fora.
13. **Novo (2026-07-14):** a placa de Espetinhos anuncia horário próprio ("segunda a sexta 8h–17h / sábado 8h–14h") e um WhatsApp de pedido dedicado — esse horário é só da produção/venda avulsa de espetinhos, ou vale para o pedido dentro do cardápio geral do truck? Isso pode indicar uma operação paralela (venda de espetinho cru para assar em casa) que merece ser separada do escopo do delivery de comida pronta — a confirmar antes de presumir que é a mesma coisa.
14. **Novo (2026-07-14):** confirmar se o grupo padrão de adicionais de lanches vale integralmente para o Truck Kids (porção infantil) e o Truck Vegetariano, ou se algum item deveria ficar restrito nesses dois — ver Documento 02 §6.9.
15. **Novo (2026-07-14):** os adicionais "Bife de filé mignon" (R$ 25) e "Bife de lombo" (R$ 20) do grupo de sanduíches valem como adicional livre em qualquer sanduíche, ou só fazem sentido combinados ao produto de origem?

---

**Próximo passo:** aguardar validação deste documento pelo Riarley. Em seguida, revisão cruzada com os Documentos 02 e 03, e só depois submissão das pendências acima ao Chico. Nenhum wireframe deve começar antes disso.
