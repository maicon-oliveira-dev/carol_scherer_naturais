# Etapa 06.0 — Busca, filtros e navegação do catálogo

Carol Scherer Naturais · 17/12/2026 · [Abrir o catálogo](../pages/catalogo.html)

**Parecer: pronto para apresentação local no Chrome.** Para a reunião, usar a árvore de trabalho atual servida por HTTP local. É possível demonstrar busca, filtros, histórico, navegação entre produtos e preparação e cópia da consulta. O número do WhatsApp continua vazio. A abertura de uma conversa real depende da confirmação do contato pela Carol.

## Integridade

Branch `feat/catalogo-naturais-v1`, HEAD `1223c0e9f2685e6d5d53d11e7bafeed27b549dae`. O Git foi conferido antes e depois do trabalho. Já havia seis arquivos rastreados modificados e vários arquivos locais não rastreados, incluindo recursos necessários à interface. O HEAD sozinho não reproduz a apresentação. As alterações anteriores foram preservadas. Não houve reset, clean, commit, push ou publicação.

## Diagnóstico e mudanças

| Evidência | Correção |
|---|---|
| “VITAMINA   C” com vários espaços internos retornava zero. As oito buscas de referência com espaçamento normal já funcionavam. | A busca reduz espaços consecutivos e remove espaços nas pontas. O texto digitado é ajustado ao confirmar ou sair do campo. A URL e os links usam a versão limpa desde a digitação. |
| Valores de marca e categoria inexistentes permaneciam na URL enquanto os controles exibiam todas as opções. | Ao abrir o catálogo, os parâmetros são comparados ao cadastro sem distinguir caixa ou acentos. Opções reconhecidas retornam à grafia cadastrada. Parâmetros de filtro vazios ou inválidos são removidos. |
| O tamanho do histórico permaneceu em três entradas após selecionar marca e categoria. A aplicação substituía o estado anterior a cada alteração. | Cada mudança de seletor e limpeza efetiva cria uma entrada. A primeira mudança em uma edição da busca cria uma entrada, as teclas seguintes atualizam essa mesma entrada. Enter ou saída do campo encerram a edição. Voltar, avançar e restaurar a página pelo cache recompõem os controles e a lista a partir da URL. |
| A contagem dependia de margem negativa. Durante o refinamento, o texto de exemplo mais longo ficou cortado em 768 px. | Contagem e botão ocupam posições próprias na grade do formulário. O exemplo final ocupa cerca de 170 px no campo de 217 px em 768 px. Os controles têm 48 px de altura, fundo marfim, borda discreta e foco verde. |
| A mensagem sem resultados oferecia pouca orientação. | O estado vazio sugere uma palavra mais curta ou a limpeza dos filtros. O controle de limpeza permanece visível. |

### Arquivos desta etapa

- `assets/js/catalogo-core.js` — limpeza de espaços e identificação dos filtros válidos.
- `assets/js/app.js` — sincronização da busca, controles, histórico e contexto dos links dentro do bloco do catálogo.
- `pages/catalogo.html` — formulário, contagem anunciada e mensagem de estado vazio.
- `assets/css/vitrine.css` — acabamento dos controles e adaptação às larguras disponíveis. A composição dos produtos foi mantida.
- `tests/catalogo.test.cjs` — três novos testes para buscas reais, nomes e códigos com filtros e parâmetros da URL.
- Este relatório e as capturas em `docs/etapa-06-0/`.

Home, Marcas, fichas, rotinas, imagens, telefone e cadastro não receberam alterações nesta etapa.

## Conferência do cadastro

| Busca | Quantidade | Referências encontradas |
|---|---:|---|
| Piugene | 2 | 1655, 1714 |
| Vitamina C | 1 | 1655 |
| 1655 | 1 | 1655 |
| Espuma | 1 | HER3054 |
| Limpeza facial | 1 | HER3054 |
| Lavanda | 2 | HER3050, 60203327 |
| doterra | 5 | 60203327, 60203419, 60203323, 60203605, 60203421 |
| Hialurônico | 1 | HER2516 |

As buscas pelo nome completo e pelo código de cada um dos 15 itens retornaram o produto esperado. A pesquisa sem acento e com caixa alternada por “hIaLuRoNiCo” encontrou o gel. “proteCAO solar” encontrou o Onface. Busca vazia ou só com espaços retornou 15 itens sem outros filtros. “nada-aqui” retornou zero.

Cada marca tem cinco produtos. As sete categorias são Cuidados faciais (3), Proteção solar (1), Cabelos (1), Higiene pessoal (2), Corpo (1), Aromaterapia (2) e Óleos essenciais (5). Foram verificadas as 32 combinações dos quatro estados de marca com os oito de categoria, incluindo as opções “Todas”. O roteiro comparou os IDs na ordem do cadastro, a contagem, o estado vazio, os controles e os parâmetros da URL. “Lavanda” com Herbia encontrou HER3050. Com Óleos essenciais, encontrou 60203327.

## Validação executada

**Suíte local.** `node --test tests/*.test.cjs` passou nos nove testes anteriores às edições e nos 12 testes da versão final. Nenhuma falha ou omissão. `git diff --check` passou.

**Navegador.** Roteiros temporários em Playwright, Chrome 159.0.8154.59 headless, servidor HTTP local e movimento reduzido. Os fluxos funcionais e a matriz de seis janelas foram executados em rodadas distintas.

- O histórico restaurou quatro estados para trás e quatro para frente após digitar “Espuma”, selecionar Herbia e Cuidados faciais e limpar. Também foram verificados acesso direto com opções inválidas, grafias alternativas e voltar/avançar entre catálogo filtrado e ficha. Uma checagem pontual em arquivo local confirmou a URL e dois resultados para “lavanda” neste Chrome.
- A partir da Home, foram percorridas as três marcas pela página Marcas e pelos atalhos diretos. A passagem por Marcas incluiu o primeiro produto de cada seleção e a volta. Em 390 px, os 15 produtos foram abertos pelo catálogo com Enter, conferindo título, volume, imagem, contexto dos três filtros e produto único no retorno. Também foram percorridos os 12 destinos entre fichas faciais, com consulta do produto de destino e retorno aos filtros originais.
- As imagens do catálogo foram decodificadas nas seis janelas e as das 15 fichas no percurso móvel. Não foram observadas imagens ausentes nas rodadas concluídas. A sequência de Tab percorreu busca, marca, categoria e limpeza com foco visível. O roteiro mediu controles de 48 px, espaço para os valores de categoria e ausência de rolagem horizontal. Foram conferidos os três filtros de marca, estado vazio e limpeza em cada largura.
- Em 360 e 390 px, o modo de toque foi emulado e a altura disponível foi reduzida em 380 px para simular o teclado. Busca, seletores e botão permaneceram visíveis. Enter retirou o foco da busca no modo de toque. Essa simulação não reproduz o teclado nativo de um aparelho.
- Contraste calculado por luminância relativa dos valores CSS, com arredondamento. Texto dos campos sobre marfim claro 12,60:1, exemplo de busca 6,44:1, contagem sobre a página 6,18:1, botão 10,39:1, anel de foco contra a página 7,19:1. A borda alcança 3,55:1 ou mais nos fundos normais dos controles. A medição foi restrita à área de filtros.
- As rodadas de busca, histórico e navegação terminaram sem erros de console. Uma primeira simulação do WhatsApp registrou duas recusas de conexão local. A repetição com fila maior no servidor e espera pela decodificação das imagens terminou sem erros de console, falhas HTTP ou exceções de página. Não foi possível atribuir uma causa definitiva à ocorrência inicial.

### Atendimento

| Verificação | Resultado |
|---|---|
| Configuração real | `assets/js/config.js` mantém telefone vazio. Link oculto e sem destino nas 15 fichas. |
| Diálogo no navegador | Nas 15 fichas, abertura por teclado, nome e apresentação corretos, edição, Escape, botão fechar e restauração do foco passaram. |
| Cópia real no navegador | No Piugene, o Chrome recebeu permissões de leitura e escrita. A Clipboard API devolveu o mesmo texto editado após o clique em “Copiar mensagem”. Não houve simulação da API nessa verificação. |
| WhatsApp simulado | Uma configuração sintética, restrita à resposta em memória do navegador, ativou o link nas 15 fichas. Foram conferidos domínio wa.me, mudança do texto e codificação de acentos, &, + e %. Nenhum telefone foi gravado no projeto. Nenhuma conversa foi aberta ou mensagem enviada. |

## Capturas da versão final

| Celular | Tablet e desktop | Telas largas |
|---|---|---|
| [360 × 800](etapa-06-0/360x800.jpg) | [768 × 1024](etapa-06-0/768x1024.jpg) | [1440 × 900](etapa-06-0/1440x900.jpg) |
| [390 × 844](etapa-06-0/390x844.jpg) | [1024 × 768](etapa-06-0/1024x768.jpg) | [1920 × 1080](etapa-06-0/1920x1080.jpg) |

Exemplos adicionais de [busca combinada](etapa-06-0/active.jpg), [óleos dōTERRA](etapa-06-0/oils.jpg), [foco no tablet](etapa-06-0/focus768.jpg), estado vazio [no celular](etapa-06-0/vazio-360.jpg) e [no desktop](etapa-06-0/vazio-1440.jpg).

## Roteiro de apresentação e pendências

1. Abrir [Lavanda](../pages/catalogo.html?q=Lavanda), mostrar as duas marcas e filtrar por Herbia. Voltar no navegador para recuperar ambos os produtos.
2. Limpar e buscar [Vitamina C](../pages/catalogo.html?q=Vitamina+C). Abrir Piugene, seguir para outro cuidado e retornar à seleção original.
3. Preparar uma consulta e demonstrar a edição e a cópia. Explicar que o canal direto aguarda confirmação do telefone.

Antes de publicar, confirmar o número com DDI e DDD, verificar o destinatário e testar o link real. Conferir em aparelhos físicos com teclado nativo, Safari e Firefox, leitor de tela e permissões de cópia bloqueadas. Validar também o domínio final em HTTPS e a inclusão dos arquivos locais não rastreados no pacote de publicação. A auditoria foi local e não incluiu envio real, hospedagem ou testes de rede móvel.
