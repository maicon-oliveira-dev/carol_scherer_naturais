# Etapa 02.3 — Refinamento da faixa de marcas

16/12/2026 · feat/catalogo-naturais-v1

## Alterações

Em assets/css/home.css, a faixa voltou a reunir o título à esquerda, os três quadros no centro e Todas as marcas à direita a partir de 1024 px. Entre 704 e 1023 px, o título e o link ficam acima da fileira. Em telas menores, os quadros ficam empilhados com largura máxima de 312 px.

As três artes de assets/img/logos foram conferidas antes do ajuste. Biozenthi usa contain sobre um degradê marfim e verde suave. Herbia e dōTERRA usam cover para preencher os quadros sem deformação. O enquadramento recorta apenas as margens do cenário nas seis larguras revisadas. A posição vertical da Herbia foi ajustada para 46% para manter o subtítulo visível. Os arquivos e suas cores originais foram preservados.

Os quadros têm borda de 1 px e cantos de 9,6 px. Hover e foco realçam a borda, aplicam sombra leve e revelam a chamada abaixo da arte em 260 ms. O espaço da chamada permanece reservado para evitar deslocamento. No toque, a mensagem fica visível.

## Validação local

Inspeção de capturas em Chromium 148 com Playwright. Nenhum excesso horizontal, letra ou símbolo cortado. A altura do link inclui a chamada de aproximadamente 29 px fora do quadro.

| Resolução | Quadros por linha | Altura do quadro | Altura total do link |
|---|---:|---:|---:|
| 360 × 800 | 1 | 112 px | 141 px |
| 390 × 844 | 1 | 112 px | 141 px |
| 768 × 1024 | 3 | 96 px | 125 px |
| 1024 × 768 | 3 | 102,4 px | 132 px |
| 1440 × 900 | 3 | 112 px | 141 px |
| 1920 × 1080 | 3 | 112 px | 141 px |

- Hover e foco visível nos três links em 1024 × 768 sem mudança de posição ou tamanho. A preferência por movimento reduzido diminuiu a transição para 0,01 ms.
- Enter e toque único simulado abriram os filtros biozenthi, herbia e doterra com cinco produtos cada. Todas as marcas abriu pages/marcas.html.
- node --test tests/*.test.cjs retornou quatro aprovações e nenhuma falha. git diff --check passou. Servidores locais encerrados.

## Escopo e pendências

Esta etapa alterou apenas o CSS da faixa e criou este relatório. As alterações locais anteriores, o hero, a fotografia, o HTML, os produtos e os filtros foram preservados. Sem commit, push ou publicação.

O texto pequeno incorporado ao logo Biozenthi tem contraste baixo na arte original. Recomenda-se conferir a leitura em aparelhos físicos. A validação de toque foi simulada.
