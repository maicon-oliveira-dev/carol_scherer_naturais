# Etapa 04.2 — Vitrine editorial dos produtos

17/12/2026 · `feat/catalogo-naturais-v1` · [Abrir o catálogo](../pages/catalogo.html)

## Funcionamento e arquivos

- `pages/catalogo.html` mantém os controles de busca, marca, categoria, limpeza, contagem e estado vazio. Carrega os dados de `fichas.js`, os cenários de `produto.css` e os estilos de `vitrine.css`. A abertura foi compactada para aproximar o destaque dos filtros.
- Em `assets/js/app.js`, o bloco do catálogo percorre uma única vez o resultado filtrado. O primeiro artigo recebe destaque pela posição na sequência. Sem filtros, é o Piugene. Se não houver resultados, a vitrine fica vazia e aparece o aviso. Cada link carrega o ID e o contexto dos filtros. Os cartões de relacionados das fichas continuam com a renderização anterior.
- `assets/css/vitrine.css` apresenta o destaque e a sequência vertical sem caixas. Abaixo de 640 px, o destaque tem foto centralizada sobre o texto. Os demais itens mantêm foto, marca, apresentação, nome e link, com o resumo disponível na ficha. A partir de 640 px todos exibem o resumo ao lado da foto. Nomes de 22 a 28 px, descrições de 16 a 17 px e links de pelo menos 44 px de altura.
- Os textos vêm dos [resumos verificados na etapa 03.3](ETAPA_03_3_FICHAS_EDITORIAIS.md). Os cenários mantêm as paletas de marca, sombra e escala por embalagem. A luz tem uma variação por código, estável ao filtrar. Os 15 recortes originais foram reutilizados sem edição ou duplicação.

## Capturas e medidas

Chrome headless via Playwright em servidor HTTP local. Capturas de página inteira sem filtros. Medidas arredondadas do lado da área fotográfica em pixels CSS.

| Janela | Destaque | Demais produtos |
|---|---:|---:|
| [360 × 800](etapa-04-2/360x800.jpg) | 300 | 130 |
| [390 × 844](etapa-04-2/390x844.jpg) | 300 | 133 |
| [768 × 1024](etapa-04-2/768x1024.jpg) | 307 | 190 |
| [1024 × 768](etapa-04-2/1024x768.jpg) | 400 | 190 |
| [1440 × 900](etapa-04-2/1440x900.jpg) | 400 | 190 |
| [1920 × 1080](etapa-04-2/1920x1080.jpg) | 400 | 190 |

## Resultados

- Nas seis janelas, o roteiro comparou os IDs na ordem exibida com o cadastro. Foram 15 itens sem duplicação, cinco para cada marca ao filtrar e 15 após limpar. A contagem acompanhou cada resultado. Não houve rolagem horizontal.
- Os 90 cenários medidos ficaram nas faixas previstas. Os recortes foram carregados e mantiveram as proporções, com tolerância de 0,1 px para arredondamento de subpixel. A revisão visual incluiu as seis aberturas e a sequência completa em 360 px.
- Em 360 × 800, cada produto foi isolado por código, marca e categoria. Enter abriu a ficha correspondente a cada um dos 15 destaques. O retorno restaurou os três valores e o resultado único nos 15 casos. A busca por “geranio” encontrou Gerânio e “inexistente” exibiu o estado vazio.
- `node --test tests/*.test.cjs` executou cinco testes, todos aprovados. Nenhuma falha ou omissão. `git diff --check` passou.

## Limites

As validações usaram janelas simuladas com movimento reduzido. Não houve teste em aparelhos físicos, outros motores de navegador ou leitor de tela. O roteiro de navegador foi temporário. O Git foi conferido antes e depois das alterações. Home, Marcas, fichas e alterações locais anteriores foram preservadas. Sem commit, push ou publicação.
