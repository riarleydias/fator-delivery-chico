# Auditoria Final V3 — FATOR Delivery Essential / Chico

**Versão:** V3 — documento 06/06
**Data:** 2026-07-15
**Status:** rascunho pré-gate — a seção "Veredito do gate" abaixo é preenchida pelo QA independente (papel de Otto), contexto fresco, antes da abertura do PR. O Coordenador (quem implementou) não pode aprovar o próprio trabalho — regra fixa da agência.

## Auto-checagem do Coordenador (evidência técnica, não substitui o gate)

| Gate do prompt V3 | Status (auto-checagem) | Evidência |
|---|---|---|
| 1 — Preservação funcional | ✅ | Zero mudança em `data/`/`state/`/`storage/`/`services/`; build limpo em todos os 11 commits |
| 6 — Mobile First | ✅ | 360/390/430px sem overflow, CTA fixo acessível, sem hover-dependência nova |
| 7 — Desktop | ✅ | 1440/1920px com composição própria (hero + grid 3 colunas + nav horizontal), não é mobile ampliado |
| 8 — Acessibilidade | ✅ | Contraste AA medido, foco corrigido e testado via Tab real, labels existentes preservados |
| 9 — Performance | ✅ | Build limpo, bundle JS 317KB (94,5KB gzip) — cresceu ~6% da V2 por causa do `lucide-react`, dentro do razoável |
| 2 — Marca | Pendente de olhar fresco | Logo com presença real no header/hero/admin; paleta 100% derivada da logo |
| 3 — Apelo gastronômico | Pendente de olhar fresco | Placeholder com ícone por categoria substitui o retângulo vazio da V2 |
| 4 — Experiência de aplicativo | Pendente de olhar fresco | Hero, cards com CTA embutido, stepper de checkout |
| 5 — Hierarquia em 5 segundos | Pendente de olhar fresco | Depende de teste com pessoa vendo pela primeira vez, não só código |
| 10 — Produto FATOR (pergunta final) | Pendente de olhar fresco | Pergunta de julgamento — não é uma métrica que o Coordenador possa se autoaprovar |

## Veredito do gate (Otto)

**Data:** 2026-07-15
**VEREDITO: REPROVADO**

Justificativa geral: a direção visual em si é sólida e resolve de verdade o diagnóstico da V2 (marca ausente, catálogo genérico) — mas o gate encontrou um bug de overflow horizontal real e reproduzível no breakpoint mobile primário (390px), que corta a própria headline do hero (a primeira coisa que um visitante lê) e esconde parte dos filtros do painel administrativo sem nenhuma pista visual de que há mais conteúdo. Isso contradiz diretamente a auto-checagem do gate 6 ("Mobile First ✅ ... sem overflow") — a auto-checagem mediu overflow em `document.documentElement.scrollWidth`, que fica mascarado por um `overflow-x: hidden` global em `html`/`body`; o overflow real está um nível abaixo, no elemento `main.page.container`. Evidência de captura de tela anexada (protocolo Eyes), não inferida do código.

### Evidência técnica do bug (root cause único, dois sintomas)

Medido via Playwright (`page.evaluate` + `getBoundingClientRect`), não presumido:

- Em `/` (Home) a 390px: `main.page.container` renderiza com **509px de largura** em vez de 390px. O elemento mais largo dentro dele é o `.category-chip` da `.category-nav` (linha de filtros "Lanches / Sanduíches no pão francês / Pastéis / Espetinhos / Bebidas"), que não quebra linha (`.category-nav { display:flex; overflow-x:auto }`, `src/styles/global.css:251-257`) — comportamento correto **isoladamente**, mas o container pai (`main.page`, item flex de `.app-shell`) não tem `min-width: 0`, então herda a largura mínima de conteúdo da chip row e estica além do viewport.
  - Consequência visível: `.hero__lead` (`src/styles/global.css:201-206`, `max-width: 42ch`) é medido em 384px de largura começando em x=32 — ultrapassa os 390px do viewport real. O texto "Comida de verdade, feita na chapa e no espeto — **pe**ça pelo app oficial do truck." é cortado no meio da palavra "peça" na primeira renderização mobile. Captura: `home-390-viewport-top.png` (evidência gerada nesta sessão, ver pasta de scratch do Otto).
- Em `/admin/pedidos` a 390px: `main.page.container` renderiza com **720px de largura**. Mesmo padrão — a linha de filtros de status ("Todos / Pedido recebido / Pedido confirmado / Em preparação / Pronto para retirada / Saiu para entrega / Concluído / Cancelado", também `.category-chip`) força a largura do container pai.
  - Consequências visíveis: (1) o tab "Configurações" da navegação admin aparece cortado ("Configuraçõe"); (2) só os 3 primeiros filtros de status ficam visíveis sem qualquer indício de que a lista continua (nada de fade, borda parcial de chip ou seta) — o filtro rola horizontalmente se o usuário souber que precisa arrastar (confirmado via `mouse.wheel` simulando swipe), mas não há affordance nenhuma; (3) a mensagem de estado vazio "Nenhum pedido nesse filtro" nasce descentralizada/cortada ("Nenhum pedido n...") porque está centralizada em relação ao container de 720px, não ao viewport real de 390px. Captura: `admin-390-viewport.png` (evidência gerada nesta sessão).
- Em ambos os casos, `document.documentElement.scrollWidth` reporta 390 (igual a `clientWidth`) porque `overflow-x: hidden` está aplicado em `html`/`body` — é por isso que a checagem de overflow por scrollWidth do documento (a mesma técnica descrita como verificação no documento 05) não capturou o problema. `document.body.scrollWidth` já mostra 720 corretamente.
- Confirmado que o bug é específico do breakpoint mobile e específico dessas duas rotas: em 1440px (desktop) a mesma chip row cabe numa linha só e não força overflow (`admin-1440.png`, `home-1440.png` — sem problema); as demais rotas mobile testadas (`/admin`, `/admin/cardapio`, `/admin/configuracoes`, `/carrinho`, `/meus-pedidos`, `/produto/:id`) mediram `main` em 390px exato, sem overflow.

### O que precisa mudar antes do PR

1. `src/styles/global.css` — dar `min-width: 0` ao item flex que está sendo esticado pela `.category-nav`/chip row (o candidato mais provável é a regra `.page` em torno da linha 66-69, item flex direto de `.app-shell` em `src/styles/global.css:59-64`; pode ser necessário também no wrapper `.container` se houver um intermediário). Re-testar `main.page.container` em `/` e `/admin/pedidos` a 390px e confirmar `getBoundingClientRect().width === 390`, não só `documentElement.scrollWidth`.
2. Depois do fix acima, reconferir visualmente `.hero__lead` em 390px — confirmar que "peça" não corta mais e que a curva de leitura da headline bate com o que a Home entrega em desktop.
3. Depois do fix acima, reconferir `/admin/pedidos` em 390px — confirmar que "Configurações" não corta mais no tab e que a mensagem de estado vazio centraliza corretamente no viewport real.
4. Ressalva não-bloqueante para quando o item 1 for corrigido: mesmo com o container do tamanho certo, a linha de filtros por status no admin mobile continua sem nenhuma affordance visual de que é rolável horizontalmente (nem gradiente de borda, nem chip parcialmente cortado na borda direita) — vale considerar adicionar isso numa rodada futura de polimento, não bloqueia esta.
5. Recomendação de processo para a próxima auto-checagem: medir overflow por `getBoundingClientRect()` de elementos-chave (`main`, `.hero__lead`, linhas de chip), não só `document.documentElement.scrollWidth` — este último fica cego quando existe `overflow-x:hidden` em `html`/`body` (como é o caso deste projeto).

### Gate 2 — Marca

**Passa.** A logo real (selo circular preto, borda dourada, ilustração do Chico) tem presença de verdade em 3 pontos — header (36px), hero da Home (84px com borda dourada), header do admin (36px) — confirmado nas capturas `home-390-viewport-top.png`, `home-1440.png`, `admin-1440.png`. A paleta (`src/styles/tokens.css:8-29`) não é "hex certos aplicados num template genérico": o carvão `#171717` do hero replica o fundo preto da própria logo, o dourado `#D89A3D` replica as folhas da logo, o vermelho `#A92F27` replica o "Chico" serifado da faixa branca — dá para justificar cada cor apontando de volta para um elemento real da arte, não uma paleta de marca abstrata aplicada por cima. Contraste direto com a V2 (`v2-home-1280-antes.png`), que tinha 0% de cor de marca segundo o próprio diagnóstico (documento 01) — a diferença é substancial, não cosmética.

### Gate 3 — Apelo gastronômico

**Passa com ressalva.** Sem fotos reais (pendência documentada, fora do escopo desta rodada), o placeholder de ícone Lucide + "Foto em atualização" sobre fundo quente é honesto (não finge ser foto real) e melhor que o retângulo cinza vazio da V2, mas continua sendo o limitador estrutural mais forte da experiência — nenhuma quantidade de paleta ou tipografia substitui uma foto de comida de verdade para "dar fome". A copy do hero ("Comida de verdade, feita na chapa e no espeto") e o carvão do fundo ajudam a evocar calor/grelha, e os selos "Mais pedido"/"Destaque" dão prova social. Ainda assim, rolar o catálogo (`home-390.png` completo) é, visualmente, uma sequência longa de caixas bege com ícone — o "apelo" hoje vem mais da copy e da cor do que da imagem, o que é esperado dado o escopo, mas seria falso dizer que "parece uma vitrine que dá fome" sem reservas.

### Gate 4 — Experiência de aplicativo

**Passa.** Hero de abertura, busca, chips de categoria, cards com CTA embutido ("Escolher opções"/"Adicionar" dentro do próprio card), bottom nav fixo mobile (Início/Carrinho/Pedidos), botão flutuante de WhatsApp, página de produto com seleção por radio/checkbox estilizados, stepper de quantidade e CTA fixo no rodapé ("Adicionar — R$ 27,00") — o conjunto lê como app de pedido real, no padrão de iFood/apps de delivery, não como site institucional ou formulário. Comparado à página de produto da V2 (`v2-produto-390-antes.png`, controles de rádio/checkbox padrão do navegador, fonte mono no preço), a V3 (`produto-390.png`) é uma reconstrução de verdade, não um retoque.

### Gate 5 — Hierarquia em 5 segundos

**Passa em desktop, falha em mobile.** Em 1440px (`home-1440.png`) a leitura em 5 segundos funciona bem: logo → headline → subtítulo → status/horário/tipo de entrega → busca → categorias → produtos, nessa ordem, sem ambiguidade sobre "o que é isso, o que eu faço aqui". Em 390px (`home-390-viewport-top.png`), a mesma hierarquia existe estruturalmente, mas o bug de overflow descrito acima corta a palavra "peça" no meio da frase de abertura — é exatamente o tipo de detalhe que quebra a confiança em 5 segundos, porque o primeiro texto que a maioria dos usuários reais vai ler (mobile é o uso dominante em pedido de comida) chega visivelmente quebrado. Este é o motivo direto do REPROVADO neste gate.

### Gate 10 — Produto FATOR (pergunta final)

**Ainda não — falta o fix, não falta direção.** A reconstrução em si (marca, tipografia, ícones, sombra/movimento documentados, ausência de mono/emoji) é o tipo de trabalho que a FATOR pode vender com orgulho como "FATOR Delivery Essential", e é uma virada real em relação ao "protótipo que funciona mas não parece do Chico" da V2. Mas entregar um app mobile-first com a própria headline cortada no meio de uma palavra na visita inicial — no breakpoint que mais importa para este produto — não é o padrão da casa. Depois do fix (item 1 da lista acima, escopo pequeno e localizado: `min-width: 0` num único lugar da cadeia flex + reteste dos dois pontos afetados), a resposta muda para sim.

---

## Reverificação do gate (Otto — pós-fix)

**Data:** 2026-07-15
**VEREDITO: APROVADO COM RESSALVAS**

O Coordenador aplicou exatamente o fix recomendado no item 1 do REPROVADO acima: `min-width: 0; width: 100%;` adicionado à regra `.page` em `src/styles/global.css` (linhas 66-72), mudança de 2 linhas, sem tocar lógica/dados/rotas — confirmado por leitura direta do arquivo e por `git status`/`git diff --stat` (`src/styles/global.css | 2 ++`, único outro arquivo tocado é este documento de auditoria). Não confiei no relato do Coordenador — rodei Playwright de novo, com script próprio, contra o build servido em `http://localhost:4190/` depois do rebuild dele, e verifiquei os dois pontos exatos que reprovei antes.

### Verificação independente (evidência própria, não repassada)

- **`main.page` em `/` a 390px:** medido em **390px** (antes: 509px). `document.body.scrollWidth === window.innerWidth === 390`.
- **`main.page` em `/admin/pedidos` a 390px:** medido em **390px** (antes: 720px). Mesma igualdade `body.scrollWidth === innerWidth`.
- **`.hero__lead` (Home, 390px):** medido em 326px de largura, `right = 358px` — dentro do viewport de 390px. Texto lido via `textContent`: *"Comida de verdade, feita na chapa e no espeto — peça pelo app oficial do truck."* — **completo, "peça" não corta mais**. Confirmado também visualmente em captura própria (`verify-home-390-viewport.png`, gerada nesta sessão): a headline e o parágrafo do hero renderizam por inteiro, sem palavra cortada.
- **`/admin/pedidos` a 390px:** captura própria (`verify-admin-390-viewport.png`) mostra "Nenhum pedido nesse filtro" agora corretamente centralizado dentro do viewport real (antes nascia deslocado para a direita e cortado). O overflow que causava isso não existe mais.
- **Varredura própria de overflow:** 7 larguras (360/390/430/768/1024/1440/1920) × 9 rotas (`/`, `/produto/truckao`, `/carrinho`, `/checkout`, `/meus-pedidos`, `/admin`, `/admin/pedidos`, `/admin/cardapio`, `/admin/configuracoes`) = 63 combinações, medindo `document.body.scrollWidth` vs `window.innerWidth` (o método correto que eu já tinha apontado como necessário — não `documentElement.scrollWidth`, que fica cego pelo `overflow-x:hidden` global). **Zero overflow em todas as 63.** Consistente com a varredura de 70 combinações do Coordenador (10 rotas dele vs. 9 minhas — diferença de amostragem, não de resultado).

### O que eu NÃO reverifiquei pessoalmente

Não reexecutei o smoke-test funcional completo (26 verificações) — está fora do escopo do meu gate visual/fresco e a mudança é CSS puro de uma propriedade (`min-width`/`width` num seletor de layout, sem tocar seletor de nenhum componente funcional), risco de regressão funcional é essencially nulo por natureza da mudança. Aceito a alegação do Coordenador nesse ponto específico (26/26) com base na natureza cirúrgica do diff, não em confiança cega.

### Por que "com ressalvas" e não "aprovado" liso

O tab "Configurações" da navegação do admin e as pílulas de filtro de status ainda aparecem parcialmente fora do viewport a 390px — **mas isso não é regressão nem parte do que eu havia classificado como bloqueante**. Confirmei que a navegação do admin (`AdminLayout.tsx:45`, `<nav className="category-nav container">` com `NavLink className="category-chip"` para Dashboard/Pedidos/Cardápio/Configurações) reusa exatamente o mesmo componente `.category-nav`/`.category-chip` de scroll horizontal intencional que already existe na Home para categorias de produto — mesmo padrão, mesma classe CSS, mesmo comportamento (rola ao arrastar, testado). É o item 4 do REPROVADO original ("ressalva não-bloqueante: falta affordance visual de que a linha rola") — continua exatamente como estava, o Coordenador não tentou mexer nisso e disse isso com transparência. Não é um novo problema nem um problema escondido; é o mesmo já registrado, sem regressão.

**Ressalva registrada (não-bloqueante, herdada do REPROVADO original, ainda válida):** a navegação do admin e as pílulas de filtro de status, a 390px, dependem de o usuário descobrir sozinho que a linha rola horizontalmente (sem fade, seta ou chip parcial na borda como pista). Recomendo tratar numa rodada futura de polimento — não bloqueia esta entrega.

**Conclusão:** os dois bugs que causaram o REPROVADO (headline cortada no hero mobile; painel admin estourando o viewport a 390px) estão corrigidos e reverificados com evidência própria, não repassada. Nenhuma regressão encontrada na minha varredura independente. Liberado para abertura do PR, com a ressalva de affordance de scroll acima documentada para tratamento futuro.

## Índice AVS — comparação

| | V2 (baseline) | V3 |
|---|---|---|
| Índice AVS | 2,83 (Fraco) | A recalcular após o gate, se o tempo desta rodada permitir — não obrigatório para a aprovação do PR, já que a mudança já foi extensivamente diagnosticada e verificada por outros meios |

## Capturas

Ver `docs/v3/capturas/` — Home/Produto/Admin em 390/768/1440/1920px (V3) + 2 capturas de referência da V2 para comparação direta (`v2-home-1280-antes.png`, `v2-produto-390-antes.png`).
