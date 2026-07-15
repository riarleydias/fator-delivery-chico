# Diagnóstico Visual da V2 — FATOR Delivery Essential / Chico

**Versão:** V3 — documento 01/06
**Data:** 2026-07-15
**Responsável:** Coordenador (papel analítico do Método AVS — Marina é a proprietária formal do método; nesta rodada específica, o toolset dela não incluía a ferramenta de shell necessária nesta máquina — mesma limitação de ambiente já registrada no gate de QA da V2. Otto segue como gatekeeper na etapa final.)
**Método aplicado:** AVS — Atmospheric Visual System, v0.7, com o **Profile "Produto/App de Pedido"** registrado nesta rodada em `vault/FATOR/Metodos/AVS/AVS-PROFILES.md` (primeiro uso real desse Profile).
**Fonte completa:** `vault/FATOR/Produtos/FATOR-Delivery-Essential/implantacoes/Chico/avs/` (4 mapas + scorecard + cenário) — este documento resume o essencial para quem só precisa do resultado, não do processo de medição.

---

## O que foi medido, não presumido

Antes de qualquer mudança de CSS/HTML, os 4 mapas obrigatórios do método rodaram sobre a V2 publicada:

1. **Mapa Estrutural** — Home, Produto, Carrinho, Checkout, Acompanhamento, Meus Pedidos, Admin.
2. **Mapa Cromático** — medição real via Playwright (`getBoundingClientRect`), não estimativa visual.
3. **Mapa de Atmosfera Visual** — 11 dimensões do Core + a dimensão nova "Estados" do Profile.
4. **Mapa de Microdetalhes** — sombra, raio, ícone, tipografia, contraste, espaçamento, com valor real do código.

## Os 3 achados que mais importam

### 1. Zero cor de marca em uso (achado quantitativo)

Medição real na Home: **63,1% papel neutro / 36,9% branco / ~0% cor de marca**, em qualquer breakpoint. Verde e âmbar (a paleta da V2) somavam juntos menos de 1% da área visível — não era "verde e âmbar dominando", era **ausência total de qualquer cor derivada da marca real do Chico**. Essa é a causa mensurável mais grave por trás do diagnóstico "não parece o app do Chico".

### 2. Continuidade cromática violada em toda a jornada

Todas as 10 telas da jornada do cliente usavam o mesmo fundo neutro, sem exceção — o oposto do que o método recomenda (nunca mais de 2 telas consecutivas com a mesma cor dominante). Essa repetição, mais do que qualquer escolha pontual de cor, é a raiz da sensação "catálogo"/"documento" relatada.

### 3. Ausência simultânea de 4 dimensões de atmosfera

Cor, Materialidade, Iluminação e Textura empataram na nota mais baixa (2,0/5) — zero sombra real (só 1 elevação sutil, uso inconsistente), zero luz, zero textura, zero cor de marca. Ao mesmo tempo, **Estrutura (3,5) e Conversão (3,8) estavam sólidas** — a engenharia por trás da experiência nunca foi o problema.

## Índice AVS — V2 (baseline)

**2,83 — classificação "Fraco"** (faixa 2,00–2,99, `AVS-SCORING.md`). Ver `avs-05-scorecard-chico-v2.md` para a tabela completa por dimensão e peso.

## O que isso confirma sobre a V3

O diagnóstico do Riarley (prompt V3, §2) estava certo na leitura geral e mais preciso ainda depois da medição: o problema não era a paleta específica escolhida, era a ausência completa de qualquer decisão de marca na camada visual. Isso também confirma que a V3 pode (e deve) ser tratada como reconstrução da camada visual sobre uma base estrutural que já funciona — exatamente a regra central que o próprio prompt definiu ("congelar a engenharia, reconstruir a experiência visual").
