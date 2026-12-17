# Etapa 04.2.1 — Refinamento da vitrine editorial

17/12/2026 · `feat/catalogo-naturais-v1` · [Catálogo](../pages/catalogo.html) · [Etapa anterior](ETAPA_04_2_CATALOGO_EDITORIAL.md)

## Composição

Em `assets/css/vitrine.css`, a largura máxima passou de 992 para 1504 px com a fonte raiz padrão. O limite mantém as margens do site em 1440 px e permite distribuir as duas colunas em monitores maiores. Os títulos usam 26 a 34 px no desktop. A descrição tem até 46 caracteres de largura aproximada e usa 16 a 17 px. A área dos links tem pelo menos 44 px de altura.

Todos os artigos têm cenário 4:3. A partir de 768 px, a foto fica à esquerda nos resultados ímpares e à direita nos pares. O seletor considera a posição na lista já filtrada. Em telas menores, cada artigo apresenta marca e volume, título, foto centralizada, resumo e link. O primeiro produto segue as mesmas regras visuais dos demais.

Em `assets/js/app.js`, a única mudança desta etapa foi separar o cabeçalho de cada produto em `showcaseItem` para manter a ordem de leitura no celular. A luz, a superfície e a transição para o marfim ficam numa camada CSS atrás do recorte. A escala usa a altura do cenário e respeita os ajustes ópticos de cada tipo de embalagem. A sombra permanece estática.

## Capturas e medidas

Capturas de página inteira no Chrome headless com Playwright e servidor HTTP local. Os tamanhos abaixo são os mesmos para os 15 produtos em cada janela, arredondados em pixels CSS.

| Janela | Cenário | Disposição |
|---|---|---|
| [360 × 800](etapa-04-2-1/360x800.jpg) | 328 × 246 | Vertical |
| [390 × 844](etapa-04-2-1/390x844.jpg) | 352 × 264 | Vertical |
| [768 × 1024](etapa-04-2-1/768x1024.jpg) | 343 × 257 | Alternada |
| [1024 × 768](etapa-04-2-1/1024x768.jpg) | 460 × 345 | Alternada |
| [1440 × 900](etapa-04-2-1/1440x900.jpg) | 520 × 390 | Alternada |
| [1920 × 1080](etapa-04-2-1/1920x1080.jpg) | 520 × 390 | Alternada |

## Validação

- Nas 90 combinações de produto e janela, o roteiro confirmou a proporção 4:3, a imagem inteira dentro do cenário e o tamanho mínimo dos links. A comparação entre colunas admitiu diferenças de arredondamento inferiores a 0,05 px. Não houve rolagem horizontal.
- Foram revisadas visualmente as seis aberturas e as 15 embalagens em 390 px, incluindo as claras da Herbia e as escuras da dōTERRA. Em 768 px a largura fica abaixo da referência de desktop para acomodar as duas colunas.
- Em cada janela, a lista completa, os filtros de Biozenthi, Herbia e dōTERRA e a limpeza dos filtros mantiveram a ordem, a contagem e a disposição esperada. Cada marca exibiu cinco produtos.
- Em 360 px, os 15 percursos por código, marca e categoria abriram a ficha correta com Enter. O retorno restaurou os três valores e o resultado único. Também passaram as buscas sem resultado e por “geranio” sem acento.
- `node --test tests/*.test.cjs` executou cinco testes. Todos passaram, sem falhas ou omissões. `git diff --check` passou.

O roteiro de navegador foi temporário. Não foram testados aparelhos físicos ou outros motores de navegador. O Git foi conferido antes das edições. As alterações locais anteriores, as imagens, a Home, Marcas e as fichas individuais foram preservadas. Sem commit, push ou publicação.
