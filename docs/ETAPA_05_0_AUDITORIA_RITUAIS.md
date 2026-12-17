# Etapa 05.0 — Auditoria dos rituais de cuidados

Carol Scherer Naturais · 17/12/2026 · [Ficha piloto do Piugene](../pages/produto.html?id=biozenthi-piugene-serum-vitamina-c-50)

**Decisão proposta.** A ficha já comporta uma sequência numerada entre as abas e “Continue explorando”. Os quatro produtos têm cadastro, textos e recortes reutilizáveis. O piloto deve aparecer apenas no sérum 1655. A ordem completa é uma proposta editorial diurna da curadoria. As fontes consultadas não confirmam um protocolo conjunto das duas marcas.

## 1. Integridade da árvore local

- `git status -sb` indicou `feat/catalogo-naturais-v1` acompanhando `origin/feat/catalogo-naturais-v1`, sem divergência indicada localmente. Nenhuma atualização do remoto.
- HEAD `1223c0e9f2685e6d5d53d11e7bafeed27b549dae` — “feat: estrutura inicial do catálogo natural”.
- Antes do relatório, `git diff --stat` mostrou 709 inserções e 75 exclusões em seis arquivos modificados fora do índice. São `assets/css/home.css`, `assets/js/app.js`, `index.html`, `pages/catalogo.html`, `pages/marcas.html` e `pages/produto.html`. Nada preparado para commit.
- Havia 70 arquivos não rastreados, dos quais 13 em assets, 56 em docs e um em tests. Incluem `produto.css`, `marcas.css`, `vitrine.css`, `fichas.js`, `destaques.js`, fotos, logos, relatórios, capturas e `tests/fichas.test.cjs`. O HEAD isolado não representa a interface auditada. Preservar essa árvore na implementação.
- Escopo desta etapa restrito a este documento. Nenhuma edição de código, estilo, imagem ou cadastro. Sem commit, push ou publicação.

## 2. Estrutura observada

| Arquivo | Evidência e consequência |
|---|---|
| [pages/produto.html](../pages/produto.html), linhas 8–19 e 35–57 | Uma página atende aos 15 IDs. Carrega tokens, base, componentes, Home, catálogo e produto. Scripts deferidos carregam menu, configuração, produtos, núcleo, fichas e aplicação. O retorno precede `#product-detail`. O template `#product-details` fornece as abas. O aviso de ID inválido e `#related-products` ficam fora do detalhe. O diálogo é independente. |
| [assets/js/produtos.js](../assets/js/produtos.js) | `window.CAROL_PRODUCTS` reúne id, nome, marca, marcaSlug, categoria, apresentacao, codigo, imagem e fonte. Os três primeiros itens do ritual são de Cuidados faciais. Onface é de Proteção solar. Marca e categoria sozinhas não definem o grupo. |
| [assets/js/fichas.js](../assets/js/fichas.js) | `window.CAROL_FICHAS[id]` fornece resumo, sobre, caracteristicas, uso e, conforme o item, linha, embalagem e fonte alternativa. Nenhum dos quatro substitui a URL do cadastro. Não há associação estruturada de rotinas. |
| [assets/js/app.js](../assets/js/app.js), linhas 127–220 | O primeiro parâmetro id é comparado por igualdade exata. A ausência de correspondência revela `#product-missing`. No sucesso, o script monta a abertura, aplica `data-marca` ao contêiner e acrescenta `productNotes()` com abas, fonte e código. A fonte efetiva é `ficha.fonte || product.fonte`. A chamada da rotina caberia após a linha 215, antes da seleção de relacionados. |
| [assets/css/produto.css](../assets/css/produto.css), linhas 1–115 e 141–220 | As variáveis de marca estão em `.product-editorial[data-marca]`. A cena inclui máscara, luz, superfície, sombra e escala por embalagem. Em 48rem, `.product-editorial .product-scene` ocupa duas linhas da grade. Reusar essa classe sem isolamento pode deslocar os passos ou tingir a Herbia de âmbar. |
| [assets/js/catalogo-core.js](../assets/js/catalogo-core.js) e app.js, linhas 6–8, 99–125 e 165–172 | A busca normaliza acentos, caixa e espaços extremos em nome, marca, código e categoria. Marca e categoria têm comparação exata. O catálogo atualiza a URL e `productUrl(id)` propaga q, marca e categoria. Na ficha, marca e categoria são validadas contra o cadastro e o retorno aponta ao catálogo local. Sem contexto, volta a `catalogo.html`. |

**Conflito confirmado.** Os relacionados atuais excluem a ficha aberta, filtram pela marca e tomam os três primeiros na ordem do cadastro. No Piugene aparecem Onface 1688, Condicionador 1012 e Roll-on 1714. O Onface seria repetido no passo 04. O Hidratante 789 pode ocupar a vaga. As duas fichas Herbia também podem ser acessadas mantendo o contexto original de busca Biozenthi, pois o filtro pertence ao retorno, não à seleção da rotina.

## 3. Produtos, imagens e evidência editorial

As páginas oficiais abaixo foram abertas em 17/12/2026. Nomes, referências e apresentações correspondem ao cadastro local. Cada link WebP aponta ao arquivo existente em `assets/img/produtos/<marcaSlug>/<id>.webp`.

| Etapa | Produto e fonte oficial | Referência e apresentação | ID exato | Recorte |
|---|---|---|---|---|
| 01 | [Herbia · Espuma de Limpeza Facial](https://www.herbia.com.br/espuma-de-limpeza-facial) | HER3054 · 50 ml | `herbia-espuma-de-limpeza-facial` | [WebP](../assets/img/produtos/herbia/herbia-espuma-de-limpeza-facial.webp) |
| 02 | [Biozenthi · Piugene Sérum Vitamina C 50%](https://biozenthi.com.br/produtos/piugene-serum-vitamina-c-50-nanoencapsulada-30ml/) | 1655 · 30 ml | `biozenthi-piugene-serum-vitamina-c-50` | [WebP](../assets/img/produtos/biozenthi/biozenthi-piugene-serum-vitamina-c-50.webp) |
| 03 | [Herbia · Gel Creme Facial Triplo Ácido Hialurônico](https://www.herbia.com.br/face-e-corpo/skincare/gel-creme-facial-triplo-acido-hialuronico) | HER2516 · 50 g | `herbia-gel-creme-facial-triplo-acido-hialuronico` | [WebP](../assets/img/produtos/herbia/herbia-gel-creme-facial-triplo-acido-hialuronico.webp) |
| 04 | [Biozenthi · Onface Protetor Solar Facial FPS 65](https://biozenthi.com.br/produtos/onface-protetor-solar-facial-fps-65-uva-pf-23-50g/) | 1688 · 50 g | `biozenthi-onface-protetor-solar-facial-fps-65` | [WebP](../assets/img/produtos/biozenthi/biozenthi-onface-protetor-solar-facial-fps-65.webp) |

Os quatro WebP foram decodificados em memória com Pillow. Todos têm 800 × 800 px, canais RGBA e alfa de 0 a 255. A faixa com conteúdo ocupa 672 px de altura. As larguras são 222, 296, 200 e 324 px na ordem acima. A espuma tem centro da caixa alfa em x = 432, cerca de 32 px à direita do centro. Avaliar visualmente o peso do aplicador antes de corrigir o alinhamento. Manter o arquivo inteiro, proporções e margens transparentes.

### O que os fabricantes sustentam

1. **Limpeza.** A [Herbia, no modo de usar da espuma](https://www.herbia.com.br/espuma-de-limpeza-facial), indica massagem na pele seca, pausa de cerca de um minuto e enxágue. A dica posterior cita o sérum de ácido hialurônico da própria Herbia. A passagem da limpeza para um sérum tem respaldo, mas a escolha do Piugene é da curadoria.
2. **Sérum.** A [Biozenthi, no modo de usar do Piugene](https://biozenthi.com.br/produtos/piugene-serum-vitamina-c-50-nanoencapsulada-30ml/), orienta aplicação no rosto limpo e seco, antes de cremes, protetores e maquiagem. Recomenda associar proteção solar. É a evidência direta mais forte para a posição 02. Não indicar aplicação sobre a pele ainda molhada após o enxágue.
3. **Hidratação.** A [Herbia, na descrição e no modo de usar do gel creme](https://www.herbia.com.br/face-e-corpo/skincare/gel-creme-facial-triplo-acido-hialuronico), descreve finalização dos cuidados após tratamento intensivo, massagem do centro para fora e absorção natural, de dia ou à noite. A página não cita Piugene nem determina sua posição em relação ao Onface.
4. **Proteção solar.** A [Biozenthi, no modo de usar do Onface](https://biozenthi.com.br/produtos/onface-protetor-solar-facial-fps-65-uva-pf-23-50g/), indica aplicação generosa sobre o rosto seco antes da exposição ao sol. Orienta reaplicação durante a exposição e após suor intenso, banho, natação ou secagem com toalha. Não especifica uma transição a partir do gel Herbia.

**Limite editorial.** O sérum precede o creme e o protetor segundo a Biozenthi. A posição relativa entre gel e protetor, a combinação exata dos quatro itens e a compatibilidade entre fórmulas não foram confirmadas pelas fontes. Tampouco há intervalo cronometrado entre essas camadas. A pausa da espuma se refere apenas ao enxágue. Não atribuir a sequência às marcas, prometer resultados combinados ou sugerir uso universal. Antes de divulgar o conjunto como instrução de aplicação, confirmar a ordem 03 → 04 e as restrições dos rótulos vigentes. Até lá, trabalhar com etapas editoriais e remeter às instruções individuais.

## 4. Proposta visual e leitura

**COMO INCLUIR NA ROTINA** será o h2 de uma seção aberta após a fonte das abas e antes dos relacionados. Identificar a seleção como sugestão editorial diurna. Cada passo terá número de dois dígitos, função, produto, apresentação, frase curta e um único destino quando aplicável. Os rótulos abaixo são propostas de navegação.

| Número | Função | Cenário e ação |
|---|---|---|
| 01 | Limpeza | Sálvia e creme, espuma à esquerda no desktop. Link “Conhecer a espuma”. |
| 02 | Sérum | Marfim e âmbar, Piugene à direita. Indicação textual “Você está nesta ficha”, sem link para a própria página. |
| 03 | Hidratação | Creme e sálvia, gel à esquerda. Link “Conhecer o gel creme”. |
| 04 | Proteção solar | Marfim e luz dourada, Onface à direita. Link “Conhecer o protetor”. |

Usar a fonte editorial existente nos títulos e na numeração. Manter a leitura em 16–17 px, linhas curtas e áreas de toque de pelo menos 44 px. Suavizar apenas o fundo com gradientes e sombra estática sob o frasco. Sem molduras, carrossel, divisórias de tabela ou animação contínua. Reservar dimensões antes do carregamento e evitar duplicar a descrição da abertura ou a íntegra de “Como usar”.

### Metas para as seis janelas

Medidas propostas para a implementação, ainda sem validação visual da seção.

| Janela | Organização | Área visual sugerida |
|---|---|---|
| 360 × 800 | Uma coluna. Número e título, imagem, texto e ação. Permitir quebra do nome do gel. | 224 × 168 px |
| 390 × 844 | Mesma ordem, imagem centralizada e link próximo do texto. | 248 × 186 px |
| 768 × 1024 | Iniciar alternância em 48rem se o texto couber sem compressão. | 288 × 216 px |
| 1024 × 768 | Duas colunas, alinhamento vertical pelo centro. | 336 × 252 px |
| 1440 × 900 | Limitar a largura à coluna da ficha, com texto de até 44ch. | 384 × 288 px |
| 1920 × 1080 | Manter o limite do cenário e da leitura, sem ampliar o frasco indefinidamente. | 384 × 288 px |

## 5. Arquitetura proposta para o piloto

**Separar participação e exibição.** Uma rotina pode mencionar vários IDs. Uma segunda associação explícita habilita a seção apenas em `biozenthi-piugene-serum-vitamina-c-50`. Estar listado nos passos não ativa a seção nas outras três fichas. Não criar páginas adicionais nem carregar fichas dentro de fichas.

| Arquivo futuro | Responsabilidade |
|---|---|
| `assets/js/rotinas.js` — novo | Definir uma coleção por chave de rotina e um mapa de ID anfitrião para chave. Cada passo guarda produtoId, função e, se aprovada, frase contextual. A posição no array determina o número. Guardar estado de revisão e fonte adicional apenas se houver evidência específica da combinação. Referenciar produtos e fichas por ID, sem copiar nomes, imagens, URLs ou instruções. |
| `pages/produto.html` — alterar | Carregar rotinas após fichas e antes de app, com defer. Incluir o CSS após produto.css. Definir um template inerte com section, h2 identificado, introdução e ol. Nenhum contêiner vazio nas outras fichas. |
| `assets/js/app.js` — alterar | Dentro do fluxo de detalhe válido, chamar uma função de montagem após `productNotes()`. Usar os auxiliares locais `element()`, `root` e `productUrl()`. Resolver a rotina pelo anfitrião, validar todos os dados e montar em memória. Retornar os IDs efetivamente exibidos para o filtro de relacionados. |
| `assets/css/rotinas.css` — novo | Restringir regras a `.care-routine`. Usar grade e variáveis locais por marca. Reaproveitar tokens, sem aplicar `.product-editorial` novamente nem mudar a cena principal. |
| `tests/rotinas.test.cjs` — novo | Cobrir referências, exclusividade do piloto, integridade da sequência, deduplicação e comportamento sem dados. Usar a abordagem Node e VM dos testes de cadastro. |

**Estrutura HTML prevista.** Uma seção com `aria-labelledby` apontando ao h2 contém uma lista ordenada de quatro itens. Cada li reúne h3, figura decorativa com alt vazio se o nome estiver no texto, frase e link ou estado atual. Manter a ordem 01–04 no DOM. Gerar os números visuais pelo índice, sem dupla leitura. No item 02, usar `aria-current="step"` e identificação visível, sem botão desativado. Alternar apenas as áreas visuais por CSS. Usar foco visível e links com nomes distintos.

**Regras de integração.**

1. Sem associação, dados ausentes, IDs repetidos, item sem imagem cadastrada ou anfitrião fora da lista, omitir a seção inteira e manter os relacionados atuais. Tratar a ausência do novo arquivo de dados sem interromper consulta ou abas. Para erro de rede da imagem, preservar nome e link.
2. Produzir apenas três links de ficha na rotina. Usar `productUrl()` inclusive entre marcas. Não transportar um endereço externo de retorno, empilhar parâmetros de origem, usar `history.back()` como único retorno nem interceptar a navegação nativa. A volta ao catálogo continua determinada pelos filtros originais.
3. Apenas após inserir a seção, excluir os IDs exibidos dos candidatos de mesma marca antes de `slice(0, 3)`. No piloto devem restar 1012, 1714 e 789. Com menos candidatos, mostrar apenas os disponíveis. Sem candidatos, manter a seção de relacionados oculta. Nas outras 14 fichas, preservar a regra atual, inclusive os links naturais de volta à ficha do sérum.
4. Não atribuir ao passo atual um novo botão de consulta. A mensagem deve continuar ligada somente ao produto aberto. Não mover os controles das abas nem reutilizar seus IDs.

## 6. Evidências executadas e sequência de validação

**Nesta auditoria.** `node --test tests/*.test.cjs` executou cinco testes, todos aprovados, sem omissões. A suíte cobre cadastro, filtros, assinaturas e fontes configuradas, caminhos locais e integridade das fichas. A conferência das páginas oficiais e a leitura dos canais alfa foram independentes da suíte.

Um teste de leitura em Chrome headless local, 390 × 844, abriu as quatro fichas, ativou “Como usar” e confirmou painel visível, largura natural de 800 px e destino da fonte igual ao cadastro em todas. No Piugene, a URL de retorno observada foi `catalogo.html?q=1655&marca=biozenthi&categoria=Cuidados+faciais`. Os três relacionados mantiveram os mesmos parâmetros. Nenhum teste de uma rotina implementada foi realizado.

**Ordem para a próxima etapa.**

1. Validar o enquadramento editorial e resolver as pendências de conteúdo antes de publicar orientações conjuntas. Registrar uma linha de base visual da ficha existente.
2. Criar dados e testes de consistência. Integrar o template e o componente exclusivamente ao piloto. Conferir uma única instância, quatro passos, um item atual, três links, nenhuma repetição nos relacionados e ausência nas outras 14 fichas e em ID inválido.
3. Aplicar a composição responsiva. Nas seis janelas, registrar capturas e medir cortes, rolagem horizontal, contraste, foco, zoom de 200%, títulos longos e ordem de leitura com teclado e leitor de tela. Verificar que o cabeçalho fixo não oculta o foco.
4. Exercitar catálogo filtrado → Piugene → cada destino → retorno ao catálogo, inclusive em nova aba, acesso direto e histórico do navegador. Testar a ausência de dados, abas, consulta, edição, cópia, Escape e foco restaurado. Reexecutar a suíte e comparar Home, Marcas, catálogo e fichas sem rotina com a linha de base.

**Risco residual.** O HTML da ficha atende a todo o catálogo e app.js é compartilhado por outras páginas. Carregar o novo recurso somente em produto.html, consultar o DOM apenas no fluxo de detalhe e manter os seletores isolados reduz o risco de regressão. Não há necessidade de alterar o filtro, a Home, Marcas, o catálogo, os recortes ou os quatro cadastros para o piloto.
