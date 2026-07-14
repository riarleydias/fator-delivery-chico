# MAPA DE TELAS, FLUXOS E REGRAS DE NEGÓCIO — CHICO

**Versão:** 2.0 (substitui a v1 — snapshot preservado em `v1/`)
**Data:** 2026-07-14
**Responsável:** Equipe FATOR — síntese multidisciplinar (Arquiteto de Informação, Especialista em UX, Arquiteto de Software, UX Writer, Especialista em Sistemas de Delivery)
**Status:** Documento corrente — já implementado no protótipo funcional (`entregaveis/clientes/chico/prototipo/`). Este documento depende das decisões fechadas no Documento 01 (Escopo) — nenhuma tela ou regra aqui contradiz o que foi definido lá.
**Objetivo:** Mostrar quais telas existem, como se conectam, o que acontece em cada uma, quais decisões o usuário toma, quais validações existem, quais erros podem ocorrer e quais estados devem ser previstos — de forma que a equipe de design consiga desenhar wireframes e a equipe técnica consiga estimar o projeto só com este material, sem precisar de código para entender o comportamento esperado.

> **Mudanças de v2:** (1) a tela "Conta do cliente" foi renomeada para **"Meus Pedidos"** — não é uma conta tradicional, é um histórico local (ver §7.2.12 e a nota de nomenclatura do Documento 01 §10); (2) adicionada a **confirmação de maioridade** no fluxo de pagamento quando há bebida alcoólica no carrinho (§7.2.8, Regra 15); (3) explicitado o **aviso de novo pedido** no dashboard administrativo (§7.3.2); (4) impressão de comanda já estava mapeada em v1 (§7.3.4), mantida sem mudança de conteúdo.

---

## 7.2 Mapa de telas do cliente

### 1. Tela inicial da loja

**Elementos:** logo, nome, status (aberto/fechado/pausa), horário, tempo estimado, indicação de entrega/retirada disponível, banner, busca, categorias, destaques, cardápio, carrinho, conta.

**Estados:**
- Aberto — navegação e finalização liberadas.
- Fechado — navegação liberada, finalização bloqueada (ver Regra 01).
- Pausa temporária — mesmo comportamento do fechado, mas com mensagem específica ("Voltamos às 19h", por exemplo) e reabertura automática no horário configurado.
- Somente retirada — entrega desligada temporariamente (ex.: sem entregador disponível no momento), retirada segue liberada.
- Somente entrega — retirada desligada temporariamente (ex.: ponto físico fechado por algum motivo, mas entrega segue ativa).
- Sem produtos — nenhuma categoria com item disponível (situação excepcional); mensagem clara de que o cardápio está sendo atualizado, sem tela em branco.
- Erro de carregamento — mensagem de "não foi possível carregar a loja agora" com opção de tentar novamente, nunca tela em branco silenciosa.

### 2. Busca

- Pesquisa por nome do produto (não por ingrediente nesta versão — ver Documento 01 §7, decisão de manter simples).
- Resultado vazio: "Nenhum resultado para '[termo]' — veja o cardápio completo" com atalho de volta.
- Produto indisponível aparece no resultado, mas marcado como indisponível (não desaparece da busca — o cliente precisa saber que existe, só não pode comprar agora).
- Termo buscado é destacado visualmente no resultado.

### 3. Categoria

- Nome e descrição curta da categoria (ex.: "Espetinhos — feitos na hora").
- Lista de produtos da categoria, na ordem definida pelo admin.
- Produto indisponível aparece esmaecido/marcado, não desaparece da lista.
- Carregamento: indicador visual simples enquanto os produtos carregam.
- Categoria vazia: não deveria acontecer (produto sem categoria ativa é ocultado antes, ver Documento 01 §6) — se acontecer por falha de dados, mostrar "Nenhum produto disponível nesta categoria no momento".

### 4. Detalhe do produto

- Foto, nome, descrição completa, ingredientes, preço, variações, adicionais (com limites), quantidade, observação, subtotal atualizado em tempo real, botão de adicionar ao carrinho.

**Estados:**
- Sem foto: espaço reservado neutro com o nome do produto, nunca ícone de imagem quebrada.
- Indisponível: produto visível, mas botão de adicionar desativado, com aviso "Esgotado no momento".
- Variação obrigatória não escolhida: botão de adicionar desativado até a escolha ser feita, com indicação visual do que falta (ex.: "Escolha o sabor").
- Limite mínimo de adicionais não atendido: mesmo comportamento — botão desativado, indicação do que falta.
- Limite máximo de adicionais excedido: sistema impede marcar um adicional a mais, com aviso "Máximo de X adicionais atingido".

### 5. Carrinho

- Itens, edição de quantidade, exclusão, adicionais visíveis por item, subtotal, taxa, total, indicação de entrega/retirada, botão de continuar.

**Estados:**
- Vazio: tela dedicada com CTA para o cardápio (ver Documento 01 §9).
- Produto alterado (ex.: adicional que não existe mais): aviso explícito, pedindo revisão do item.
- Preço alterado: aviso explícito do novo valor, exigindo nova confirmação antes de seguir.
- Produto indisponível: aviso explícito, exige remoção antes de prosseguir.
- Estabelecimento fechado: carrinho continua acessível e editável, mas o botão de continuar para checkout fica bloqueado com mensagem clara.

### 6. Identificação

- Nome, telefone (ver Documento 01 §10 — Opção A escolhida, sem código de verificação nesta versão).
- Aceite de política de privacidade (checkbox simples, obrigatório).
- Erro de telefone: formato inválido detectado antes de prosseguir (ex.: número de dígitos incompatível), mensagem clara de correção.
- Cliente existente: se o telefone já tiver pedido anterior, sistema reconhece e pode pré-preencher nome/endereço salvos.
- Cliente novo: fluxo normal de primeiro cadastro, sem fricção extra.

### 7. Endereço

- Seleção entre endereços já salvos (se cliente existente) ou cadastro de novo endereço.
- Edição de endereço salvo.
- Campo de bairro determina a taxa de entrega (calculada automaticamente e exibida antes da confirmação).
- Bairro fora da área atendida: ver Fluxo 04.
- Opção de retirada sempre visível como alternativa nesta tela, para o cliente que mudar de ideia sobre entrega vs. retirada.

### 8. Pagamento

- PIX, dinheiro, débito, crédito (ver Documento 01 §14).
- Troco: campo aparece só quando "dinheiro" é selecionado.
- Ausência de troco: opção "não precisa de troco" disponível, evitando pergunta desnecessária quando o cliente vai pagar valor exato.
- Instruções: texto claro da chave PIX quando essa forma é escolhida (o pagamento em si não é processado automaticamente pelo sistema nesta versão — ver Documento 01 §14).
- **Confirmação de maioridade (novo em v2):** se o carrinho contém qualquer item da categoria Bebidas alcoólicas (cerveja, dose), esta tela exibe um checkbox obrigatório — "Confirmo que tenho 18 anos ou mais" — e um aviso discreto: "A entrega de bebidas alcoólicas poderá exigir confirmação de idade no recebimento." O botão de continuar fica desativado até o checkbox ser marcado (ver Regra 15, §7.5). Não é verificação documental — é uma declaração simples, sem afirmação jurídica específica não validada com o Chico (pendência real, ver Documento 04, tópico 09).

### 9. Revisão

- Mostra: itens, adicionais, endereço (ou retirada), pagamento, subtotal, taxa, total, observações, botão de confirmar.
- É a última tela antes da criação do pedido — qualquer inconsistência (preço desatualizado, item indisponível) precisa ter sido resolvida antes de chegar aqui; se não foi, o sistema bloqueia o avanço com o mesmo tipo de aviso já descrito nos estados do carrinho.

### 10. Confirmação

- Número do pedido, resumo, estimativa de tempo, status inicial ("Recebido"), botão de contato (WhatsApp), botão de acompanhar.
- É o ponto de "sem volta" — depois desta tela, qualquer alteração no pedido precisa passar pelo contato direto com o Chico (WhatsApp), não por edição automática no sistema.

### 11. Acompanhamento

- Linha do tempo de status, status atual, horário da última atualização, resumo do pedido, botão de contato, opção de cancelamento **somente se o pedido ainda estiver em status que permita** (ver Regra 11).

### 12. Meus Pedidos (v2 — renomeado de "Conta do cliente")

**Nota de nomenclatura:** não é uma conta tradicional — não há login, e "sair" não se aplica no sentido de encerrar sessão autenticada (não existe autenticação). A tela reúne o que já está salvo localmente no dispositivo.

- Dados salvos (nome, telefone, endereços) — editáveis diretamente aqui.
- Histórico de pedidos simulados: lista com data, total, status, itens.
- Detalhe de um pedido anterior.
- Repetir pedido (ver Regra 14): recoloca os itens no carrinho após revalidar disponibilidade e preço atual.
- "Esquecer meus dados" (limpa o `localStorage` do dispositivo) — substitui o "sair" tradicional, deixa claro que é sobre os dados salvos, não sobre uma sessão.

---

## 7.3 Mapa de telas administrativas

### 1. Login administrativo

- Usuário e senha, recuperação de senha, mensagem de erro clara em caso de credencial inválida, controle de sessão (mantém logado ou expira após período de inatividade — a definir na fase técnica).

### 2. Dashboard

- Pedidos novos, em preparação, prontos, em entrega, concluídos, cancelados; valor total do dia; ticket médio simples.
- **Aviso de novo pedido (novo em v2):** quando um pedido novo é criado, o dashboard mostra indicador visual (badge/contador), destaca o pedido na lista, exibe o horário de entrada, e emite um aviso sonoro discreto (silenciável pelo administrador) — desde que o navegador permita reprodução de áudio automática. No protótipo, esse aviso funciona de verdade entre abas do mesmo navegador (cliente fazendo pedido numa aba, admin aberto em outra) via evento nativo `storage` do `localStorage` — não é só um botão de simulação. **Registrar claramente na documentação técnica:** na versão real (com backend), esse aviso dependerá de sincronização em tempo real entre dispositivos diferentes, o que o protótipo local não cobre (só funciona no mesmo navegador/dispositivo).

### 3. Lista de pedidos

- Filtros por status, data, tipo (entrega/retirada); busca por cliente; ordenação por horário; valor visível na lista sem precisar abrir cada pedido.

### 4. Detalhe do pedido

- Cliente, telefone, endereço (se entrega), itens, adicionais, observação, forma de pagamento, troco (se aplicável), total, status atual, histórico de status, botão de impressão, botão de WhatsApp direto para o cliente.

### 5. Categorias

- Criar, editar, ordenar (arrastar/reordenar ou campo de posição numérica), ocultar (sem excluir), excluir — **com bloqueio se houver produto ativo vinculado** (ver Regra de integridade abaixo).

### 6. Produtos

- Listar, criar, editar, foto, preço, descrição, categoria, variações, adicionais, destaque, disponibilidade.

### 7. Grupos de adicionais

- Criar grupo, adicionar opções ao grupo, preço por opção (quando o adicional tiver custo), mínimo/máximo de seleção, permissão de repetição, associação do grupo a um ou mais produtos.

### 8. Bairros e taxas

- Cadastro de bairro, taxa correspondente, pedido mínimo (opcional, geral ou por bairro), ativo/indisponível por bairro.

### 9. Horários

- Dia da semana, horário de abertura/fechamento, intervalo (pausa), marcação de dia fechado, pausa temporária avulsa (ex.: "fechado hoje das 15h às 17h" sem precisar mexer na configuração fixa semanal).

### 10. Formas de pagamento

- Ativar/desativar cada forma (PIX, dinheiro, débito, crédito), instruções (texto da chave PIX), configuração de necessidade de troco.

### 11. Configurações da loja

- Logo, nome, telefone, WhatsApp, endereço, tempo estimado padrão, pedido mínimo geral, entrega (liga/desliga geral), retirada (liga/desliga geral), mensagem exibida quando a loja está fechada.

---

## 7.4 Fluxos obrigatórios

### Fluxo 01 — Pedido de entrega

```text
Início
→ categoria
→ produto
→ personalização
→ carrinho
→ identificação
→ endereço
→ validação do bairro
→ pagamento (+ confirmação de maioridade, se houver álcool no carrinho)
→ revisão
→ confirmação
→ acompanhamento
```

### Fluxo 02 — Pedido para retirada

```text
Início
→ produto
→ carrinho
→ retirada
→ identificação
→ pagamento (+ confirmação de maioridade, se houver álcool no carrinho)
→ revisão
→ confirmação
```

### Fluxo 03 — Produto com variação obrigatória

```text
Produto
→ escolher variação (ex.: tradicional ou artesanal; ou sabor, no caso de Pastel/Espetinho)
→ escolher adicionais
→ calcular subtotal
→ adicionar
```

Aplicação real: Truck Premium (tradicional/artesanal), Pastel (16 sabores), Espetinho (23 sabores) — ver Documento 02.

### Fluxo 04 — Bairro não atendido

```text
Informar endereço
→ sistema identifica bairro não atendido
→ bloquear entrega
→ oferecer retirada
→ permitir alterar endereço
```

**Detalhamento:** ao invés de simplesmente recusar, o sistema oferece ativamente a alternativa de retirada na mesma tela — evita que o cliente abandone o pedido por achar que "não dá pra pedir" quando na verdade só a entrega para aquele bairro não está disponível.

### Fluxo 05 — Loja fechada

```text
Acessar loja
→ exibir fechado
→ permitir navegar
→ bloquear finalização
→ informar próximo horário
```

**Detalhamento (Regra 01 aplicada aqui):** o cliente pode montar o carrinho inteiro com a loja fechada — o carrinho fica salvo (mesma persistência do Documento 01 §9) — mas ao tentar avançar para identificação/checkout, o sistema bloqueia com uma mensagem que informa o próximo horário de abertura, sem descartar o que já foi montado.

### Fluxo 06 — Pedido administrativo

```text
Novo pedido
→ alerta no painel
→ abrir pedido
→ confirmar
→ preparar
→ pronto
→ entrega ou retirada
→ concluir
```

### Fluxo 07 — Cancelamento

**Quem pode cancelar:** o administrador sempre pode; o cliente pode cancelar **somente enquanto o pedido estiver em "Recebido"** — a partir de "Confirmado" (quando o Chico já começou a separar/preparar), o cancelamento pelo cliente exige contato direto (WhatsApp) com o administrador, que cancela manualmente se aceitar.

**Em qual status:** "Recebido" (cliente ou admin) e "Confirmado" (só admin, por indisponibilidade de item ou outro motivo operacional). A partir de "Em preparação", cancelamento vira exceção operacional, não ação de tela — o preparo já consumiu insumo.

**Motivo:** obrigatório, texto curto (ex.: "item esgotado", "cliente desistiu", "endereço incorreto", "outro").

**Registro:** motivo e horário ficam no histórico do pedido (Documento 01 §16).

**Comunicação:** cliente recebe aviso claro do cancelamento (na tela de acompanhamento e, se o telefone permitir, aviso direto).

**Impacto no pedido:** pedido cancelado não conta no valor/quantidade do dashboard do dia (ver Documento 01 §18) para não distorcer o ticket médio real.

---

## 7.5 Regras de negócio obrigatórias

**Regra 01 — Loja fechada**
O cliente pode navegar e montar carrinho livremente. Não pode concluir o pedido. Não há agendamento de pedido para horário futuro nesta versão (decisão de simplicidade — ver Documento 01 §21, "fora do escopo" por omissão implícita: agendamento não foi pedido no briefing e adicionaria uma camada de validação de horário futuro sem necessidade comprovada). Recebe mensagem clara informando o próximo horário de abertura.

**Regra 02 — Produto indisponível**
Não pode ser adicionado ao carrinho. Se já estiver no carrinho quando ficar indisponível, o sistema informa e exige remoção antes de permitir avançar para o checkout.

**Regra 03 — Alteração de preço**
Se o preço mudar com o item já no carrinho, o sistema atualiza o valor, informa o cliente da mudança e exige nova confirmação antes de seguir.

**Regra 04 — Variação obrigatória**
O produto não pode ser adicionado ao carrinho sem que a variação obrigatória tenha sido escolhida.

**Regra 05 — Limite de adicionais**
Respeita o mínimo e o máximo configurados por grupo de adicionais; o sistema impede seleção fora desse limite, não só avisa depois.

**Regra 06 — Taxa por bairro**
Aplicada automaticamente assim que o bairro é informado/selecionado, antes da tela de revisão.

**Regra 07 — Pedido mínimo**
Validado antes da finalização (não só exibido como aviso): se o subtotal não atingir o mínimo configurado para aquele bairro/modalidade, o botão de avançar fica bloqueado com indicação clara do valor que falta.

**Regra 08 — Retirada**
Nunca aplica taxa de entrega.

**Regra 09 — Troco**
Só aparece como campo quando a forma de pagamento selecionada é dinheiro.

**Regra 10 — Status**
Transições seguem exatamente a ordem definida no Documento 01 §16 (Recebido → Confirmado → Em preparação → Pronto para retirada/Saiu para entrega → Concluído; Cancelado a partir de Recebido ou Confirmado). Não é permitido "pular" etapa (ex.: ir direto de Recebido para Saiu para entrega) nem voltar status.

**Regra 11 — Cancelamento**
Ver Fluxo 07 — registra motivo e horário obrigatoriamente.

**Regra 12 — Carrinho**
Persiste localmente por período definido (recomendação inicial de 24h — ver Documento 01 §9), sem exigir login.

**Regra 13 — Dados do cliente**
Nome, telefone e endereço são coletados apenas para viabilizar o pedido (LGPD — ver Documento 01 §20). Não são usados para outra finalidade nesta versão (sem envio de marketing automático, por exemplo — isso é "fora do escopo" explícito, Documento 01 §21, automação de marketing).

**Regra 15 — Confirmação de maioridade (novo em v2)**
Se o carrinho contém item da categoria Bebidas alcoólicas, a finalização fica bloqueada até o cliente marcar o checkbox "Confirmo que tenho 18 anos ou mais" na tela de Pagamento. Não é verificação documental nem gera registro adicional — é uma declaração simples. A regra jurídica de fundo (restrição de horário, verificação no recebimento) é pendência real a validar com o Chico (Documento 04, tópico 09) — o sistema não deve fazer nenhuma afirmação jurídica específica além do aviso genérico já definido no Documento 01 §14.

**Regra 14 — Repetir pedido**
Ao repetir um pedido anterior a partir da tela de conta do cliente, o sistema:
- verifica se todos os itens ainda existem e estão disponíveis (se algum não estiver, avisa e remove, como no Fluxo do carrinho);
- verifica se os preços mudaram desde o pedido original (aplica o preço atual, nunca o antigo);
- verifica se os adicionais escolhidos originalmente ainda existem no grupo correspondente;
- exige nova confirmação do cliente antes de seguir para o checkout — repetir pedido nunca finaliza automaticamente sem revisão.

---

## 7.6 Estados e mensagens

Para cada tela, os estados abaixo devem estar previstos, com linguagem simples, sem termo técnico:

| Estado | Exemplo de mensagem (linguagem simples) |
|---|---|
| Carregando | "Carregando..." (indicador visual, sem texto técnico de progresso) |
| Vazio | "Ainda não há nada por aqui." (ajustado ao contexto — carrinho vazio, histórico vazio, resultado de busca vazio) |
| Sucesso | "Pedido confirmado! Já avisamos o Chico." |
| Erro genérico | "Não foi possível concluir o pedido agora. Tente novamente ou fale com o estabelecimento." |
| Indisponível | "Esse item não está disponível no momento." |
| Sem conexão | "Sem conexão no momento. Verifique sua internet e tente novamente." |
| Sessão expirada | "Sua sessão expirou. Vamos te levar de volta ao início." |
| Loja fechada | "Estamos fechados agora. Voltamos às [horário]." |
| Produto removido | "Um dos itens do seu carrinho não está mais disponível — remova para continuar." |
| Preço alterado | "O preço de um item mudou desde que você o adicionou. Confira o novo valor antes de continuar." |
| Pedido não encontrado | "Não encontramos esse pedido. Verifique o número ou fale com o estabelecimento." |

**Princípio aplicado em todas:** nunca expor erro técnico bruto (ex.: "Erro 500 ao processar requisição") ao cliente final — sempre traduzir para uma ação clara que ele possa tomar (tentar de novo, falar com o estabelecimento, corrigir um campo).

---

## 7.7 Critérios de validação do Documento 03

- [x] Todas as telas do cliente (12) e do administrador (11) estão mapeadas.
- [x] Todos os 7 fluxos obrigatórios estão descritos.
- [x] As 14 regras de negócio estão claras e rastreáveis a uma decisão do Documento 01.
- [x] Estados de erro previstos em todas as telas relevantes (§7.6).
- [x] Nenhuma tela sem objetivo — toda tela mapeada corresponde a uma etapa da jornada do cliente ou do administrador definida no Documento 01 (§§4–5).
- [x] Nenhuma funcionalidade sem regra — cada elemento de tela do Documento 01 (§6, §18) tem comportamento e estado descritos aqui.
- [x] O fluxo de pedido pode ser compreendido sem código — este documento é 100% texto/diagrama funcional.
- [x] Este material é suficiente para a equipe de design produzir wireframes.
- [x] Este material é suficiente para a equipe técnica estimar o projeto.

---

## Revisão cruzada com os Documentos 01 e 02 (Etapa 6 do processo)

- **O escopo do Documento 01 contempla todos os fluxos deste documento?** Sim — os 7 fluxos mapeados aqui usam exclusivamente elementos já definidos no escopo (carrinho, identificação, endereço, pagamento, status, painel). Nenhum fluxo introduz feature nova.
- **O cardápio do Documento 02 pode ser representado pelo modelo de telas/produto deste documento?** Sim — a tela "Detalhe do produto" (§7.2.4) e o Fluxo 03 (variação obrigatória) suportam diretamente o modelo de Pastel/Espetinho/Truck Premium definido no Documento 02 §6.5, incluindo o caso de preço variável por variação (Espetinho).
- **As telas suportam as regras de negócio?** Sim — cada uma das 14 regras (§7.5) tem uma tela ou fluxo correspondente onde ela é aplicada (ex.: Regra 06 na tela de Endereço, Regra 09 na tela de Pagamento).
- **Há alguma funcionalidade contraditória entre os documentos?** Não identificada nesta revisão.
- **Há algo de Professional/Enterprise misturado no Essential?** Não identificado — os itens potencialmente maiores (verificação de idade para álcool, agendamento de pedido futuro, perfil "Operador", login com verificação por código) foram deliberadamente mantidos como pendência/decisão futura, não como feature já implementada nas telas ou regras deste documento.

---

**Próximo passo:** submeter os três documentos (01, 02, 03) à validação do Riarley e, na sequência, ao Chico — usando a lista consolidada de pendências (Documento 01 §23 + Documento 02 §6.9) como roteiro de conversa. Nenhum wireframe deve começar antes dessa validação.
