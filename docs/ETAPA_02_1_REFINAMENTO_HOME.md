# Etapa 02.1 — Refinamento visual da Home Premium

16/12/2026 · feat/catalogo-naturais-v1

## Alterações

Em assets/css/home.css, o contêiner existente .hero__copy passou a formar o card. O fundo verde-floresta tem 78% de opacidade, borda dourada de 1 px a 36%, raio de 20 px, sombra suave, largura máxima de 560 px e espaçamento interno fluido de 24 a 44 px. O contraste medido dispensou desfoque.

O H1 mantém Georgia, com tamanho fluido limitado a 32–64 px, entrelinha de 1,06 e espaçamento de letras de -0,04 em. A descrição tem largura máxima de 416 px, peso 400 e entrelinha de 1,55. Os dois links têm 48 px de altura, estados de hover e contorno de foco claro de 3 px afastado 4 px.

O HTML já agrupava os elementos necessários. Esta etapa alterou apenas a folha da Home e criou este relatório. O status inicial incluía alterações locais em index.html e home.css, a foto e os relatórios das etapas 01 e 02. Essas entregas foram preservadas. O SHA-256 da fotografia segue idêntico ao do PNG original. Sem mudanças no catálogo, produtos, scripts ou faixa de marcas.

## Validação

Inspeção de capturas no Chromium 148 via Playwright em servidor local. Os três produtos ficaram inteiros e fora do card nas seis resoluções, sem rolagem horizontal. A fotografia ocupa a largura total. A partir de 768 px, o card fica centralizado verticalmente à esquerda.

| Resolução | H1 em px | Composição | Menor contraste de texto |
|---|---:|---|---:|
| 360 × 800 | 32 | Foto acima, botões empilhados | 9,15:1 |
| 390 × 844 | 32,58 | Foto acima, botões empilhados | 9,15:1 |
| 768 × 1024 | 40,90 | Card sobre a foto, botões lado a lado | 9,25:1 |
| 1024 × 768 | 46,53 | Card à esquerda, título em duas linhas | 9,25:1 |
| 1440 × 900 | 55,68 | Card de 560 px, título em duas linhas | 9,25:1 |
| 1920 × 1080 | 64 | Card de 560 px, título em três linhas | 9,25:1 |

Contraste estimado em repouso pela luminância relativa sRGB das cores computadas e dos pixels de fundo nas áreas de texto, ocultando temporariamente a cor dos caracteres no navegador. Ambos os botões receberam foco visível e abriram as rotas corretas por Enter, Catálogo e Marcas.

O comando node --test tests/*.test.cjs registrou 4 aprovados e 0 falhas. git diff --check passou. Servidores de teste encerrados. Sem commit, push ou publicação.

## Pendências

Sem bloqueios observados para a apresentação local. A revisão usou dimensões simuladas no Chromium. Falta conferir em aparelhos físicos e no Safari móvel. A fotografia continua no formato e peso originais conforme o escopo.
