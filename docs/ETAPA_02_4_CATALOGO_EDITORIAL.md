# Etapa 02.4 — Catálogo editorial na Home

16/12/2026 · feat/catalogo-naturais-v1

## Entrega

A seleção mantém os quatro destaques e a ordem anterior. Cada artigo apresenta fotografia, marca, apresentação, título, resumo, três abas independentes e o link Conhecer produto. A partir de 768 px, a imagem ocupa 42% da largura à esquerda. Em telas menores, a fotografia precede o texto. A seção mantém Ver catálogo completo.

| Arquivo | Alteração |
|---|---|
| index.html | Contêiner editorial e carregamento diferido do script exclusivo da Home. |
| assets/css/home.css | Fundo marfim, superfícies em areia e sálvia, tipografia, espaçamento, estados das abas e layout responsivo. |
| assets/js/app.js | Remoção apenas da montagem antiga dos destaques. A grade de catálogo e os relacionados continuam usando o componente anterior. |
| assets/js/destaques.js | Seleção por ID, textos, artigos e controles independentes. Abas sem texto são omitidas. |
| docs/ETAPA_02_4_CATALOGO_EDITORIAL.md | Registro da implementação e validação. |

## Fontes editoriais

Nome, marca, apresentação e foto vêm de assets/js/produtos.js. Resumos e orientações foram redigidos a partir das fichas consultadas em 16/12/2026, sem incluir preços, promoções ou promessas de tratamento.

1. [Biozenthi • Piugene Sérum Vitamina C 50%](https://biozenthi.com.br/produtos/piugene-serum-vitamina-c-50-nanoencapsulada-30ml/) — nanoencapsulação, composição e aplicação no rosto limpo e seco.
2. [Herbia • Espuma de Limpeza Facial](https://www.herbia.com.br/espuma-de-limpeza-facial) — características da fórmula, massagem, tempo de contato e enxágue.
3. [dōTERRA • Lavender](https://www.doterra.com/BR/pt_BR/p/lavender-oil) — perfil aromático, destilação e componentes. A aba de uso aborda somente o aromatizador elétrico e remete ao rótulo para precauções.
4. [Herbia • Gel Creme Facial Triplo Ácido Hialurônico](https://www.herbia.com.br/face-e-corpo/skincare/gel-creme-facial-triplo-acido-hialuronico) — ingredientes e uso na etapa final de hidratação.

## Verificações

Chromium 148 com Playwright em servidor local. Inspeção visual e medição da largura do documento com Sobre e Como usar. As quatro listas de abas permaneceram em uma linha nas seis larguras.

| Resolução | Organização | Rolagem horizontal |
|---|---|---|
| 360 × 800 | Vertical | Nenhuma |
| 390 × 844 | Vertical | Nenhuma |
| 768 × 1024 | Duas colunas | Nenhuma |
| 1024 × 768 | Duas colunas | Nenhuma |
| 1440 × 900 | Duas colunas | Nenhuma |
| 1920 × 1080 | Duas colunas | Nenhuma |

- As 12 abas responderam a cliques. Cada grupo conservou sua seleção ao interagir com os demais. As quatro imagens carregaram com largura natural de 800 px.
- Setas esquerda e direita percorrem as abas em ciclo. Home e End selecionam os extremos. Tab alcança o painel ativo e depois a ficha. Verificados foco visível, aria-selected, aria-controls e correspondência com o painel exibido. As transições respeitam a regra global de movimento reduzido.
- As quatro URLs de Conhecer produto abriram fichas com os títulos esperados. Ver catálogo completo exibiu os 15 produtos. A navegação automatizada rápida interrompeu algumas transferências locais entre páginas, sem falha nas verificações dos destinos.
- node --check em app.js e destaques.js e git diff --check sem erros. node --test tests/*.test.cjs retornou 4 aprovados e 0 reprovados. A suíte existente verifica cadastro, filtros, imagens e caminhos. Os testes de interface foram executados separadamente.

## Preservação e pendências

Status inicial conferido. Preservados o hero, a faixa de marcas, arquivos locais anteriores, fotos, cadastro e filtros. Servidores de teste encerrados. Sem commit, push ou publicação.

Os destaques dependem de JavaScript. Validar em aparelhos físicos e com leitor de tela antes da publicação. Os textos são resumos locais e precisam de revisão se os fabricantes atualizarem as fórmulas ou instruções.
