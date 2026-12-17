# Etapa 02.6 — Vitrine editorial vertical

16/12/2026 · feat/catalogo-naturais-v1

## Entrega

Os quatro destaques aparecem no fluxo vertical da Home, na ordem Sérum Piugene, Espuma Herbia, Lavender e Gel Creme Herbia. Uma única moldura marfim reúne as linhas, com cantos externos arredondados, sombra discreta e divisórias de 1 px. A altura acompanha o painel selecionado em cada produto.

| Arquivo | Alteração |
|---|---|
| index.html | Retirada dos botões e do indicador de página dos destaques. |
| assets/css/home.css | Moldura única, largura máxima de 1056 px, fundos alternados nas fotos e remoção da grade paginada. Títulos de 22 a 26 px, textos de 14 a 16 px e espaçamento interno de 16 a 24 px no conteúdo. |
| assets/js/destaques.js | Remoção do cálculo de páginas, ocultação de artigos e eventos de paginação. Apenas os painéis de abas inativas recebem hidden. |
| docs/ETAPA_02_6_VITRINE_VERTICAL.md | Registro da entrega e dos testes. |

## Validação local

Inspeção visual e medições via Playwright em Chromium 148. Os quatro artigos ficaram disponíveis em todas as resoluções, com distância zero entre linhas adjacentes. As imagens originais foram decodificadas e exibidas com object-fit contain. Nenhuma paginação na Home.

| Resolução | Foto | Altura da área da imagem | Excesso horizontal |
|---|---|---:|---:|
| 360 × 800 | Acima | 136 px | 0 px |
| 390 × 844 | Acima | 136 px | 0 px |
| 768 × 1024 | Esquerda | 153,6 px | 0 px |
| 1024 × 768 | Esquerda | 170 px | 0 px |
| 1440 × 900 | Esquerda | 170 px | 0 px |
| 1920 × 1080 | Esquerda | 170 px | 0 px |

- Sobre, Características e Como usar foram ativadas nas seis larguras. Um painel visível por artigo, sem texto cortado. Os menus permaneceram em uma linha.
- As 12 abas responderam a cliques. Setas, Home e End selecionaram a aba esperada com foco visível. Tab alcançou o painel ativo e depois Conhecer produto. Cada menu preservou as escolhas dos demais.
- As quatro URLs de ficha abriram os produtos correspondentes. Ver catálogo completo exibiu os 15 itens.
- node --test tests/*.test.cjs retornou 4 aprovados e 0 reprovados. node --check assets/js/destaques.js e git diff --check passaram. Servidores de teste encerrados.

## Preservação e pendências

Status conferido antes das edições. Alterações locais anteriores preservadas. Hero, faixa de marcas, imagens, cadastro, fichas, filtros e lógica do catálogo completo ficaram intactos nesta etapa. Sem commit, push ou publicação.

A validação usou dimensões simuladas no Chromium. Permanecem pendentes os testes em aparelhos físicos e com leitor de tela.
