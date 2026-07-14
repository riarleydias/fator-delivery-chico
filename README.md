# FATOR Delivery Essential — protótipo (Fast Food e Truck Chico)

> **Este é um protótipo funcional de demonstração — não é a loja em operação real.** Os pedidos, clientes e configurações
> ficam salvos apenas no navegador usado (`localStorage`) e não representam uma operação comercial conectada a servidor.
> Não há banco de dados real, backend próprio, autenticação real, pagamento real, sincronização entre dispositivos
> diferentes nem notificação real. GitHub Pages aqui é ambiente de **validação/demonstração**, não a infraestrutura
> definitiva do sistema (essa distinção está registrada em `docs/v2/01_ESCOPO_FATOR_DELIVERY_ESSENTIAL_CHICO.md`, §0).

## Objetivo

Primeira implantação real do produto próprio da FATOR Engenharia de Software — **FATOR Delivery Essential** — usando o
**Fast Food e Truck Chico** como cliente-modelo. Este protótipo existe para o Chico validar a experiência completa
(cardápio, carrinho, checkout, acompanhamento, painel administrativo) antes de qualquer investimento em backend e
publicação comercial definitiva.

## Versão

v2 — cardápio com preços reais (cardápio físico do Chico, recebido 2026-07-14), 2 bugs corrigidos após gate de QA
independente (navegação por categoria sob `HashRouter`, item de preço provisório liberando adição gratuita ao
carrinho). Ver `docs/v2/04_PERGUNTAS_VALIDACAO_CHICO_V2.md` para o que ainda depende de resposta do Chico.

## Funcionalidades

- Cardápio completo (Lanches, Sanduíches no pão francês, Pastéis, Espetinhos, Bebidas), com variação obrigatória
  (tipo de hambúrguer, sabor de pastel/espetinho) e adicionais com limite.
- Carrinho persistente, identificação por nome + telefone no fechamento do pedido (**sem conta, sem login, sem
  senha**), endereço com taxa por bairro, entrega ou retirada, pagamento com troco, confirmação de maioridade quando
  há bebida alcoólica no carrinho.
- Acompanhamento de pedido com status simulado, histórico local ("Meus pedidos") com repetir pedido.
- Painel administrativo demonstrativo (`/#/admin`): dashboard, lista/detalhe de pedidos com troca de status e
  cancelamento, impressão de comanda, alternância de disponibilidade/destaque do cardápio, configurações
  (somente leitura nesta fase), aviso de novo pedido **real** entre abas do mesmo navegador (evento nativo `storage`).

## Como executar localmente

```bash
npm install
npm run dev
```

## Como construir

```bash
npm run build
```

Gera `dist/` (tipo-checado via `tsc -b` antes do build do Vite).

## Como publicar

Publicação automática via GitHub Actions (`.github/workflows/deploy-pages.yml`) a cada push em `main` — build, depois
`actions/upload-pages-artifact` + `actions/deploy-pages`. Não há branch `gh-pages` nem publicação manual.

## Estrutura

```text
src/
  components/   componentes de UI compartilhados (cards, tags, stepper, layout do cliente)
  data/         cardápio real, grupos de adicionais, categorias, config provisória da loja
  hooks/        hooks derivados (produtos com override do admin aplicado)
  pages/        telas por rota — checkout/ (5 passos) e admin/ (painel)
  services/     cálculo de preço/subtotal
  state/        contexto de carrinho, cliente e pedidos (React Context + localStorage)
  storage/      camada única de acesso ao localStorage (nenhum componente acessa direto)
  styles/       tokens de design (ver DESIGN.md) + folha global + impressão
  types/        tipos de cardápio e pedido
  utils/        formatação, id/código de pedido, aviso sonoro
docs/
  v1/           snapshot histórico dos 3 documentos-base originais (não editar)
  v2/           versão corrente dos documentos + o tracker de validação com o Chico
```

Direção visual (token system completo, com o processo `frontend-design-fator` documentado) em
`.claude/clientes/chico/DESIGN.md` no repositório da agência — não duplicado aqui.

## Dados provisórios (não confundir com dado real)

Sinalizados no código (`internalNote`, `basePriceProvisional`/`priceProvisional`) e listados por completo em
`docs/v2/04_PERGUNTAS_VALIDACAO_CHICO_V2.md`: 2 preços de bebida ilegíveis na foto do cardápio, volume de uma cerveja,
horário de funcionamento, bairros/taxas de entrega, ponto de retirada, e a marca visual (não existe logo do Chico em
vetor ou raster até esta data — o nome usa um lockup tipográfico provisório).

## Limitações conhecidas

- Sem backend: nada aqui sincroniza entre dispositivos diferentes.
- Sem pagamento real — PIX/dinheiro/cartão são só selecionados, nunca processados.
- Fotos de produto ainda não existem — todo item usa placeholder "Foto em atualização".
- Aviso de novo pedido no admin só funciona entre abas do **mesmo navegador**.

## Próximos passos

1. Chico responde os tópicos pendentes (`docs/v2/04_PERGUNTAS_VALIDACAO_CHICO_V2.md`).
2. Sessão de fotos dos produtos (ou fornecidas pelo Chico).
3. Logo em vetor.
4. A partir daí: sistema real (backend, banco, pagamento) e publicação comercial definitiva — este protótipo
   deixa de ser necessário nesse momento.
