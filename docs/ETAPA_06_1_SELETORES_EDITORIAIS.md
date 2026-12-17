# Etapa 06.1 — Seletores editoriais

17/12/2026 · `feat/catalogo-naturais-v1` · HEAD `1223c0e` · [Abrir catálogo](../pages/catalogo.html)

## Implementação

A única mudança de interface foi em [assets/css/vitrine.css](../assets/css/vitrine.css). O formulário continua usando os dois elementos select da etapa 06.0. A regra de melhoria progressiva exige suporte a `appearance: base-select`, `::picker(select)` e `anchor-size(width)`. Nos navegadores que não atendem a essas condições, o menu conserva a aparência do sistema, inclusive a cor de seleção definida pela plataforma.

A lista personalizada acompanha a largura do campo. Tem fundo marfim, contorno areia, cantos arredondados e sombra discreta. O fundo verde-sálvia e a marca de confirmação indicam a escolha. O contorno de foco mostra qual opção o teclado está percorrendo. A seta gira na abertura e o fundo muda suavemente ao passar o ponteiro. As transições são habilitadas apenas quando não há preferência por movimento reduzido.

As opções têm altura mínima de 46 px na escala padrão. A altura da lista permite seis opções completas em janelas altas e diminui conforme a altura disponível. O navegador escolhe o lado de abertura e mantém a rolagem da lista. Não há estado de seleção paralelo, controles duplicados ou novos manipuladores JavaScript. A busca, o histórico, a contagem e o retorno usam a lógica já existente.

## Capturas

Em cada par, a busca por “lavanda” combinada com Herbia e Aromaterapia retorna apenas o produto HER3050.

| Janela | Lista de marcas | Lista de categorias |
|---|---|---|
| 360 × 800 | [Marca](etapa-06-1/marca-360x800.jpg) | [Categoria](etapa-06-1/categoria-360x800.jpg) |
| 390 × 844 | [Marca](etapa-06-1/marca-390x844.jpg) | [Categoria](etapa-06-1/categoria-390x844.jpg) |
| 768 × 1024 | [Marca](etapa-06-1/marca-768x1024.jpg) | [Categoria](etapa-06-1/categoria-768x1024.jpg) |
| 1024 × 768 | [Marca](etapa-06-1/marca-1024x768.jpg) | [Categoria](etapa-06-1/categoria-1024x768.jpg) |
| 1440 × 900 | [Marca](etapa-06-1/marca-1440x900.jpg) | [Categoria](etapa-06-1/categoria-1440x900.jpg) |
| 1920 × 1080 | [Marca](etapa-06-1/marca-1920x1080.jpg) | [Categoria](etapa-06-1/categoria-1920x1080.jpg) |

Outros estados documentados em [marca dōTERRA](etapa-06-1/marca.jpg), [categoria Óleos essenciais](etapa-06-1/categoria.jpg), [ponteiro sobre uma opção](etapa-06-1/hover.jpg) e abertura para cima de [Marca](etapa-06-1/acima-brand.jpg) e [Categoria](etapa-06-1/acima-category.jpg).

## Validação realizada

Chrome 159.0.8154.59 headless em servidor HTTP local, com roteiros temporários de Playwright.

- Nas seis janelas, as duas listas abriram com largura igual à do campo, dentro dos limites horizontais e verticais. A opção selecionada apresentou o fundo sálvia esperado. O teste de movimento reduzido verificou a duração da transição da seta. Em modo normal, foram conferidos rotação e fundo de hover.
- Tab alcançou os dois campos com foco visível. Enter abriu e confirmou as opções. Home e setas percorreram a lista. Escape cancelou a alteração provisória e devolveu o foco ao campo. O clique no título fechou a lista. End rolou até Proteção solar e Enter confirmou o filtro.
- A combinação de busca, marca e categoria, o acesso à ficha, a volta pelo link do catálogo, a limpeza e o histórico de voltar e avançar preservaram os valores esperados, os parâmetros da URL, os IDs e a contagem. A limpeza recuperou os 15 itens. Também foram escolhidas por clique todas as quatro opções de marca e as oito de categoria, incluindo “Todas”.
- Em 360 × 800, 390 × 844 e 390 × 440 com toque emulado, foram selecionados Herbia e Cuidados faciais, retornando dois produtos. Toque fora fechou o menu e a limpeza restaurou a lista. Na janela curta as listas abriram acima dos campos, com 184 px de altura e rolagem interna.
- A árvore de acessibilidade identificou os campos como combobox com os nomes Marca e Categoria, opções selecionadas e região de status. Não houve teste com leitor de tela real.
- Em uma simulação de ausência da melhoria, a resposta CSS em memória foi servida sem o bloco de personalização. Os selects convencionais filtraram Herbia e Cuidados faciais e permitiram a limpeza. O arquivo local permaneceu intacto durante essa simulação.
- Os roteiros finais não registraram erros de console ou exceções de página. `node --test tests/*.test.cjs` executou 12 testes, todos aprovados, sem omissões. `git diff --check` passou. A suíte Node cobre a lógica do catálogo. A interação com os menus foi verificada no navegador.

## Pendências e preservação

Confirmar em aparelhos físicos, Safari, Firefox e leitores de tela. A simulação de fallback em Chrome não comprova a aparência em outros motores. O teste de toque selecionou opções e percorreu a lista até uma opção fora da área inicial por automação, sem avaliação de gesto manual em dispositivo físico.

O Git foi conferido antes e depois. Mantidas as edições locais anteriores, inclusive em vitrine.css. Nenhuma alteração em HTML, JavaScript, cadastro, imagens ou demais páginas. Sem commit, push ou publicação.
