# Etapa 04.1 — Página editorial de marcas

17/12/2026 · `feat/catalogo-naturais-v1`

Antes das edições, `git status -sb` confirmou a branch e as alterações locais das etapas anteriores. `git rev-parse --show-toplevel` confirmou a raiz `D:/desenvolvimento/trabalhos sites fora do ar/carol_scherer_naturais_base_mp`.

## Composição

Em [pages/marcas.html](../pages/marcas.html), a abertura reúne o título, uma apresentação curta e três links internos. Cada seção apresenta a seleção de produtos e leva ao catálogo filtrado. Os textos se baseiam no cadastro e nas fichas editoriais locais. O cabeçalho, o menu, o rodapé e os scripts compartilhados foram mantidos.

O novo [assets/css/marcas.css](../assets/css/marcas.css) substitui as importações de Home e catálogo nesta página. A base, os componentes e os tokens continuam compartilhados. Abaixo de 768 px, a fotografia precede o texto. Nas telas maiores, as imagens alternam de lado, com largura máxima de 544 px. Títulos fluidos de 28 a 48 px, fundos radiais e máscaras CSS integram as imagens à página.

| Marca e destino | Composição em assets/home | Logo em assets/img/logos | Posição da foto no desktop |
|---|---|---|---|
| [Biozenthi](../pages/catalogo.html?marca=biozenthi) | piugene_serum_composicao_v1.png | biozenthi.png | Esquerda, marfim e âmbar |
| [Herbia](../pages/catalogo.html?marca=herbia) | herbia_espuma_limpeza_facial_home_produto.png | herbia.webp | Direita, sálvia e creme |
| [dōTERRA](../pages/catalogo.html?marca=doterra) | doterra_lavender_lavanda_home_produto.png | doterra.png | Esquerda, lavanda e areia |

Os seis arquivos já eram usados na Home. Os fundos dos logos Herbia e dōTERRA fazem parte das imagens. O CSS suaviza suas extremidades. Nenhum original foi modificado ou duplicado.

## Validação

Capturas de página inteira em Chrome headless via Playwright, com servidor HTTP local. As dimensões indicam a janela em pixels CSS.

| Celular | Tablet e desktop | Telas largas |
|---|---|---|
| [360 × 800](etapa-04-1/360x800.jpg) | [768 × 1024](etapa-04-1/768x1024.jpg) | [1440 × 900](etapa-04-1/1440x900.jpg) |
| [390 × 844](etapa-04-1/390x844.jpg) | [1024 × 768](etapa-04-1/1024x768.jpg) | [1920 × 1080](etapa-04-1/1920x1080.jpg) |

- Nas seis janelas, as três fotos e os três logos carregaram com suas proporções naturais. A inspeção visual não mostrou embalagens cortadas. Não houve rolagem horizontal nem erros de execução.
- Nos 18 percursos, Enter no link interno moveu o foco para a seção. Tab alcançou o link de exploração com foco visível. Enter abriu a URL filtrada e o catálogo exibiu cinco produtos da marca esperada.
- `node --test tests/*.test.cjs` executou cinco testes. Todos passaram, sem falhas nem omissões. `git diff --check` passou.

## Pendências

Conferir em aparelhos físicos e outros navegadores, sobretudo as máscaras CSS. A validação usou movimento reduzido. Os três PNGs somam cerca de 6,6 MB e o logo dōTERRA pesa cerca de 1,3 MB. As duas últimas fotos têm carregamento diferido. O desempenho em rede móvel ainda não foi medido.

Home, fichas, catálogo e alterações anteriores foram preservados. Sem commit, push ou publicação.
