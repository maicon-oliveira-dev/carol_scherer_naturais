# Etapa 03.0 — Auditoria das fichas de produto

Carol Scherer Naturais · 17/12/2026 · Inspeção da árvore local antes da implementação

**Diagnóstico.** Uma única página já atende aos 15 produtos. É possível manter as URLs, o cadastro e os recortes. As prioridades são preservar o contexto do catálogo, separar os estilos da ficha e validar o conteúdo por apresentação. A consulta permite preparar e copiar a mensagem. A abertura do WhatsApp depende de um número confirmado.

## Estado inicial do repositório

`git status -sb` mostrou `## feat/catalogo-naturais-v1...origin/feat/catalogo-naturais-v1`, a branch esperada, sem indicação local de divergência. Último commit segundo `git log -1 --oneline` — `1223c0e feat: estrutura inicial do catálogo natural`. Sem atualização do remoto.

- Modificados fora do índice — `assets/css/home.css`, `assets/js/app.js` e `index.html`. O diff soma 526 inserções e 46 exclusões. Em `app.js`, as 11 linhas removidas eram a montagem de destaques em `#featured-products`. Preservar a vitrine local de `assets/js/destaques.js`.
- Não rastreados — `assets/home/`, `assets/img/logos/`, `assets/js/destaques.js`, `docs/AUDITORIA_PRE_PRODUCAO_V1.md`, `docs/ETAPA_02_HOME_PREMIUM.md` e os dez relatórios de 02.1 a 02.10 em `docs/`.
- Nenhuma alteração preparada para commit. Esta etapa acrescenta apenas este relatório.

## Fluxo atual e arquivos envolvidos

1. **Entrada.** Os cartões em `assets/js/app.js` usam `data-root` e `encodeURIComponent`. Os destaques também apontam para `pages/produto.html?id=<id>`. Exemplo válido — [Lavender](../pages/produto.html?id=doterra-lavender-lavanda). O código comercial não é a chave da URL.
2. **Seleção.** `pages/produto.html` usa raiz `../` e scripts deferidos na ordem menu, configuração, produtos, núcleo do catálogo e aplicação. Na presença de `#product-detail`, `app.js` lê o primeiro `id` com `URLSearchParams` e busca igualdade exata em `window.CAROL_PRODUCTS`. ID ausente, vazio ou desconhecido revela `#product-missing`, sem h1 ou relacionados. Sem JavaScript há apenas o aviso de `noscript` e a navegação estática.
3. **Montagem.** O script atualiza o título da aba e cria nós com `createElement` e `textContent`. Renderiza imagem, marca, h1, apresentação, categoria, código, preço e disponibilidade sob consulta, botão e fonte externa em nova aba com `noopener noreferrer`. A descrição meta é genérica. Há um parágrafo de status vazio na ficha. O retorno da cópia é escrito dentro do diálogo.
4. **Relacionados.** Filtra por `marcaSlug`, exclui o próprio ID e mantém a ordem do cadastro. Hoje são quatro por ficha. Sem candidatos, a seção permanece oculta. `renderCards` e `card` reutilizam a grade e os links do catálogo, com imagens de carregamento tardio.
5. **Filtros.** Em `pages/catalogo.html`, `app.js` restaura `q`, `marca` e `categoria`, valida as opções e usa `history.replaceState` ao editar ou limpar. A atualização pode falhar sob `file://`. `assets/js/catalogo-core.js` normaliza acentos, caixa e espaços nas pontas da busca por nome, marca, código e categoria. Combina a busca com marca e categoria exatas.

**Risco de navegação.** O histórico do navegador pode recuperar a URL filtrada. O cartão leva apenas o ID e “Voltar ao catálogo” aponta sempre para `catalogo.html`. Após navegar pelos relacionados, o histórico pode levar a outra ficha. Na implementação, transportar só os três parâmetros de filtro junto ao ID, propagá-los nos relacionados e reconstruir o destino local fixo com `URLSearchParams`. Validar marca e categoria pelo cadastro, ignorar parâmetros estranhos e omitir valores vazios. Sem contexto, manter a volta ao catálogo completo. Evitar URLs de retorno arbitrárias. Testar também o acesso direto e a abertura em nova aba.

## Cadastro, recortes e conteúdo

`assets/js/produtos.js` fornece nove campos por produto. `id` identifica a rota, `nome` e `marca` identificam o item, `marcaSlug` agrupa a marca, `categoria` alimenta o filtro, `apresentacao` indica volume ou peso, `codigo` é uma string de referência, `imagem` aponta para o arquivo local e `fonte` para a página externa. Não há descrição editorial, instruções, advertências, preço ou estoque estruturados.

| Pasta em assets/img/produtos | Códigos conferidos | Domínio indicado |
|---|---|---|
| biozenthi | 1655, 1688, 1012, 1714, 789 | biozenthi.com.br |
| herbia | HER3054, HER2516, HER1006, HER3050, HER3068 | www.herbia.com.br |
| doterra | 60203327, 60203419, 60203323, 60203605, 60203421 | www.doterra.com |

**Medição dos arquivos.** Os 15 WebP rastreados foram decodificados em memória com Pillow 12.3.0. Todos têm 800 × 800 px e extremos de alfa 0 e 255. A caixa dos pixels com alfa maior que zero ocupa 672 px de altura, com 64 px livres acima e abaixo. A largura varia de 199 a 324 px. Na espuma HER3054, a caixa horizontal vai de 321 a 543 px (fim exclusivo), com centro 32 px à direita do centro da tela de imagem. Conferir o equilíbrio visual antes de compensar qualquer posição.

Manter os arquivos e suas margens transparentes, atributos de dimensão, área quadrada e `object-fit: contain`. Aplicar luz, superfície e sombra em camadas decorativas atrás da imagem. Evitar recorte por preenchimento, filtros sobre a embalagem e ampliação que corte rótulos. Conferir bordas claras e escuras nos três cenários.

### Protocolo editorial para os 15 itens

1. Abrir cada `fonte` e conferir fabricante, mercado brasileiro, variante, apresentação e código quando disponível. Comparar com o rótulo vigente. Distinguir especialmente as lavandas HER3050 de 10 ml e 60203327 de 15 ml.
2. Registrar por ID e por seção a URL final, data, evidência, responsável e estado da revisão. Em caso de divergência ou página indisponível, solicitar confirmação documental e manter a seção pendente.
3. Planejar campos opcionais `descricao`, `modoDeUso` e `advertencias`, com referências e revisão por seção. Resumir apenas o que a fonte sustenta, preservando condições e restrições. Não inferir benefícios, dosagens, diluições, vias de uso ou indicações pelo nome, categoria ou outra marca.
4. Exibir apenas blocos revisados com conteúdo. Reter orientações que dependam de advertências ainda não confirmadas. Manter preço e disponibilidade sob consulta. Os endereços cadastrados são pontos de partida. Esta auditoria não verificou o conteúdo externo.

## Consulta e dependências compartilhadas

`assets/js/config.js` contém `whatsapp` vazio. “Preparar consulta” abre `#consulta-dialog` via `showModal()` com nome e apresentação na mensagem editável. O script remove caracteres não numéricos do telefone e aceita de 10 a 15 dígitos. Fora desse intervalo oculta o link e remove o destino. Com formato aceito, recalcula `wa.me` com texto codificado a cada edição. Não há envio automático. Confirmar o destinatário com Carol, incluindo DDI e DDD, antes de habilitar o canal.

A cópia usa Clipboard API, depois seleção e `execCommand("copy")`. Se o comando retornar falso, o status orienta a cópia manual. Proteger também contra exceções nessa segunda tentativa. O final de `app.js` registra eventos sem testar a existência dos controles. Hoje início, marcas, catálogo e produto incluem o diálogo. Remover ou renomear controles isoladamente pode quebrar a inicialização.

## CSS, acessibilidade e responsividade

A página carrega, nesta ordem, em `assets/css/`:

| Arquivo | Responsabilidade atual e decisão |
|---|---|
| tokens.css | Cores, fontes, espaços, foco e contêiner de até 84rem. Manter os valores globais. |
| base.css | Regras gerais, imagens, salto ao conteúdo, foco visível e movimento reduzido. Preservar. |
| components.css | Cabeçalho, menu, seção, botões, links, estados ocultos, diálogo e status. Reutilizar. |
| home.css | Carregado também na ficha. Conferir dependências antes de retirar a importação. Preservar as edições locais. |
| catalogo.css | Grade, cartões, filtros, estado vazio, ficha e título de relacionados. A ficha também usa a classe de metadados do cartão. |

**Proposta para a próxima etapa.** Carregar `assets/css/produto.css` por último e somente em `pages/produto.html`. Migrar as regras de `.product-detail`, seus descendentes, a mudança de colunas e o título de relacionados. Dar classe própria ao aviso de preço. Manter cartões e grade em `catalogo.css`. Delimitar os estilos por uma classe na página e aplicar `data-marca` na ficha a partir de `marcaSlug`. Evitar regras por ID.

| Cenário proposto | Cor de destaque `--ficha-cor` | Iluminação `--ficha-luz` | Superfície `--ficha-superficie` |
|---|---|---|---|
| Padrão | var(--color-primary) | var(--color-surface) | var(--color-surface-raised) |
| biozenthi | #795333 | #fffaf0 | #eee2cf |
| herbia | #345443 | #fbfff6 | #e1ebdd |
| doterra | #474265 | #fcfaff | #e8e5ef |

Paletas exploratórias, sujeitas à validação de contraste. Usar uma composição comum com gradiente radial e variáveis locais para posição da luz e opacidade da sombra. Reservar a cor de destaque para detalhes decorativos até validar legibilidade. Manter texto e controles sobre fundo estável.

**Comportamento atual.** A ficha começa empilhada e passa a duas colunas em 48rem. A grade de relacionados passa de duas para três em 48rem e quatro em 72rem. Há viewport móvel, idioma pt-BR, salto para o conteúdo, foco visível, nome do produto no alt principal e alt vazio nos cartões com nome textual. A hierarquia válida é h1, h2 de relacionados e h3 dos cartões. O diálogo tem título associado, área de texto nomeada, botão de fechar e status anunciado.

**Riscos a testar.** Dar título ao estado inválido e indicar links que abrem nova aba. Verificar quebra de nomes longos, foco e ordem de leitura, ausência de rolagem horizontal, contraste, zoom de 200%, teclado, leitor de tela, Escape e retorno do foco. Conferir a partir de 320 px e imediatamente antes e depois dos dois pontos de mudança. A redução de movimento remove a transição dos cartões, mas o efeito de escala ao passar o ponteiro continua definido.

## Validação executada

`node --test tests/*.test.cjs` com Node.js v22.20.0, na raiz do projeto — **4 passaram, 0 falharam, 0 ignorados** em 532,8886 ms. Suíte `tests/catalogo.test.cjs`.

| Verificação | Resultado |
|---|---|
| 15 registros, IDs e códigos únicos | Passou |
| Busca sem acentos e combinações de filtros | Passou |
| Assinaturas RIFF/WEBP e prefixo HTTPS das fontes | Passou |
| Existência de caminhos locais estáticos nas quatro páginas | Passou |

A inspeção de alfa foi complementar. A suíte não acessa fontes externas, descarta consultas e fragmentos na checagem de links e não executa a interface. Não houve teste em navegador, leitor de tela, dispositivo físico, área de transferência ou WhatsApp. O diagnóstico de interação e layout decorre da leitura de HTML, CSS e JavaScript.

## Sequência de implementação proposta

1. Cobrir os 15 IDs, ID ausente e inválido, quatro relacionados sem autorreferência e retorno com filtros em testes. Registrar a aparência atual do catálogo e da home para comparação.
2. Isolar em `app.js` a montagem da ficha e a construção de links. Preservar destaques, IDs existentes e diálogo. Testar catálogo filtrado → ficha → relacionado → catálogo com busca acentuada.
3. Separar o CSS mantendo primeiro o comportamento atual. Aplicar os cenários por marca e conferir os 15 recortes, incluindo o cenário padrão com marca desconhecida em teste.
4. Incorporar conteúdo conforme revisão por produto. Testar ausência de campos e fontes pendentes, sem blocos vazios.
5. Testar consulta com configuração vazia, inválida e válida simulada, edição e falha da cópia, sem enviar mensagens. Repetir a suíte e validar acessibilidade, larguras e regressões nas quatro páginas antes de aprovar a etapa visual.
