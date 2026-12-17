# Carol Scherer Naturais • Auditoria pré-produção V1

16/12/2026 · Etapa 01 · Revisão sem alterações na aplicação

## 1. Resumo executivo

**APTO COM RESSALVAS** para demonstração local. As 15 fichas abrem, os códigos conferem com as referências e a consulta pode ser preparada sem fornecer um telefone. A demonstração deve deixar claro que o envio ainda depende de Carol. Para apresentar o catálogo em tablet, prefira a orientação horizontal até corrigir o corte dos filtros em 768 px.

| Estado | Resultado |
|---|---|
| Aprovado | Integridade do catálogo, rotas locais, arquivos WebP, testes existentes e limpeza da marca anterior |
| Requer ajuste | 7 ocorrências P2 e 4 P3. Nenhuma P0 ou P1 confirmada |
| Bloqueado | Validação comercial e atendimento real por WhatsApp |
| Não testado | Publicação remota, aparelhos físicos, leitores de tela, área de transferência do sistema e comparação com originais aprovados |

## 2. Branch e commit auditados

Repositório [maicon-oliveira-dev/carol_scherer_naturais](https://github.com/maicon-oliveira-dev/carol_scherer_naturais), origin de leitura e envio. Branch feat/catalogo-naturais-v1 em 1223c0e (estrutura inicial do catálogo natural), igual à referência remota após git fetch origin. Branch e commit esperados confirmados. git status -sb limpo antes do relatório, inclusive sem arquivos novos ou alterações preparadas. git diff --stat vazio. git diff --stat origin/main...HEAD contra 95b9f1c registrou 41 arquivos, 768 inserções e 423 remoções. Nenhuma operação de integração, publicação ou gravação no histórico.

## 3. Inventário de arquivos

33 arquivos originais rastreados, excluídos .git e este relatório. Varredura recursiva com arquivos ocultos, comparação do conteúdo binário e conferência das referências. Nenhum arquivo idêntico, temporário, diretório vazio em assets ou recurso local ausente. Sem dependências de instalação para executar o site.

| Local | Conteúdo |
|---|---|
| Raiz | .gitignore, README.md, index.html |
| pages/ | marcas.html, catalogo.html, produto.html |
| assets/css/ | tokens.css, base.css, components.css, home.css, catalogo.css |
| assets/js/ | menu.js, config.js, produtos.js, catalogo-core.js, app.js |
| assets/img/produtos/ | 15 arquivos detalhados na seção 6 |
| docs/ e tests/ | AUDITORIA_BASE_MP.md e catalogo.test.cjs |

README registra execução, curadoria e contato em aberto. .gitignore cobre editores, temporários e node_modules. Todos os scripts e folhas têm uso em pelo menos uma rota. Há carregamento redundante por página (A10).

## 4. Limpeza da MP — Aprovado

Busca sem distinção de caixa pelos termos fornecidos, conferência de nomes, títulos, descrições, menus, rodapés, alt, CSS, JS, destinos externos e inspeção das fotos. Nenhum vestígio indevido. A menção histórica em docs/AUDITORIA_BASE_MP.md é intencional. O comparativo com main confirma a remoção do PDF, páginas de moda e sobre, placeholders de imagens, pages.css e main.js. base.css e menu.js preservam funções genéricas.

## 5. Resultado por página

- **Início — Aprovado para demonstração.** Marca e ícone vegetal no cabeçalho fixo. Os dois CTAs do hero abrem Catálogo e Marcas. Todas as marcas abre Marcas, os três cartões levam a cinco itens cada, os quatro destaques abrem Sérum, Espuma, Lavender e Gel Creme. Ver catálogo completo e o link do rodapé abrem o catálogo. Os destinos do conteúdo e rodapé foram carregados no navegador.
- **Marcas — Aprovado.** Três links relativos com marca correspondente. Navegação principal e móvel repetem Início, Marcas e Catálogo. Logo retorna ao início.
- **Catálogo — Requer ajuste.** Filtragem funcional, com perda de contexto na volta e texto truncado no tablet. A contagem é anunciada com role=status.
- **Produto — Requer ajuste.** 15/15 com nome, grupo, apresentação, categoria, código, imagem e href iguais ao cadastro. Cada ficha mostrou quatro relacionados. A seleção por marcaSlug exclui o ID atual. Sem ID ou com id=xx aparece Produto não encontrado e o retorno continua disponível. Falta título de nível 1 nesse estado.
- **Atendimento — Requer ajuste.** As 15 consultas incluíram nome e apresentação. O diálogo nativo abriu com foco em Fechar, fechou por Escape e pelo botão, devolvendo o foco ao acionador no teste com Escape. Mensagem inicial pede preço e disponibilidade. Ao reabrir, o texto é gerado novamente. Ver A03 e seção 11.

### Direção visual

Georgia nos títulos e fonte do sistema nos controles e textos. O título grande, as duas ações com pesos distintos e o arco com folhagem organizam bem a primeira tela. O frasco central de 15 ml aparece maior que o hidratante de 250 ml. A composição funciona como destaque editorial, sem escala física. Embalagens claras perdem definição no fundo claro. As apresentações escritas ajudam na comparação.

Espaços fluidos, cartões arredondados, bordas finas, sombras discretas e rodapé verde mantêm continuidade. Fundos areia, sálvia clara e lilás diferenciam as marcas. Verde principal #213A31 conforme referência. O sálvia #71836B está declarado, mas o texto usa #53654D, com melhor contraste. Marfim e dourado divergem (A08).

## 6. Catálogo — Aprovado quanto à integridade

Fonte local em assets/js/produtos.js. Cada ID é também o nome do arquivo sem extensão. Caminho verificado em assets/img/produtos/{grupo}/{ID}.webp, com grupos biozenthi, herbia e doterra. Ficha em pages/produto.html?id={ID}. Cada código abaixo abre a fonte consultada.

| Grupo | Nome | Categoria | Apresentação | Código e fonte | ID | Bytes | Margens E/S/D/I em px |
|---|---|---|---|---|---|---:|---|
| Biozenthi | Piugene Sérum Vitamina C 50% | Cuidados faciais | 30 ml | [1655](https://biozenthi.com.br/produtos/piugene-serum-vitamina-c-50-nanoencapsulada-30ml/) | biozenthi-piugene-serum-vitamina-c-50 | 138880 | 252/64/252/64 |
| Biozenthi | Onface Protetor Solar Facial FPS 65 | Proteção solar | 50 g | [1688](https://biozenthi.com.br/produtos/onface-protetor-solar-facial-fps-65-uva-pf-23-50g/) | biozenthi-onface-protetor-solar-facial-fps-65 | 144790 | 238/64/238/64 |
| Biozenthi | Condicionador com Óleo de Coco | Cabelos | 200 ml | [1012](https://biozenthi.com.br/produtos/condicionador-oleo-de-coco-hidratacao-e-nutricao-para-cabelos-opacos-e-danificados-200ml/) | biozenthi-condicionador-com-oleo-de-coco | 86540 | 286/64/286/64 |
| Biozenthi | Piugene Desodorante Roll-on Neem + Niacinamida | Higiene pessoal | 65 ml | [1714](https://biozenthi.com.br/produtos/piugene-desodorante-roll-on-natural-neem-niacinamida-sem-aluminio-alcool-metais-pesados-parabenos-triclosan-e-gluten-65ml/) | biozenthi-piugene-desodorante-roll-on-neem-niacinamida | 61236 | 268/64/269/64 |
| Biozenthi | Hidratante Nutritivo Corporal | Corpo | 250 ml | [789](https://biozenthi.com.br/produtos/hidratante-nutritivo-corporal-com-oleo-de-abacate-semente-de-uva-e-vitamina-e-250ml/) | biozenthi-hidratante-nutritivo-corporal | 87298 | 278/64/278/64 |
| Herbia | Espuma de Limpeza Facial | Cuidados faciais | 50 ml | [HER3054](https://www.herbia.com.br/espuma-de-limpeza-facial) | herbia-espuma-de-limpeza-facial | 54930 | 321/64/257/64 |
| Herbia | Gel Creme Facial Triplo Ácido Hialurônico | Cuidados faciais | 50 g | [HER2516](https://www.herbia.com.br/face-e-corpo/skincare/gel-creme-facial-triplo-acido-hialuronico) | herbia-gel-creme-facial-triplo-acido-hialuronico | 108810 | 300/64/300/64 |
| Herbia | Desodorante Cristal 100 g Rosqueável | Higiene pessoal | 100 g | [HER1006](https://www.herbia.com.br/face-corpo/desodorante-natural-vegano-kristal-stick-em-pedra-100g/) | herbia-desodorante-cristal-100-g-rosqueavel | 203372 | 249/64/250/64 |
| Herbia | Óleo Essencial Lavanda 40/42 | Aromaterapia | 10 ml | [HER3050](https://www.herbia.com.br/aromaterapia/oleo-essencial-lavanda-40-42/) | herbia-oleo-essencial-lavanda-40-42 | 156866 | 267/64/268/64 |
| Herbia | Óleo Essencial de Gerânio | Aromaterapia | 5 ml | [HER3068](https://www.herbia.com.br/cabelo/oleo-essencial-geranio-5ml) | herbia-oleo-essencial-de-geranio | 123710 | 300/64/301/64 |
| dōTERRA | Lavender – Lavanda | Óleos essenciais | 15 ml | [60203327](https://www.doterra.com/BR/pt_BR/p/lavender-oil) | doterra-lavender-lavanda | 151104 | 264/64/265/64 |
| dōTERRA | Lemon – Limão-siciliano | Óleos essenciais | 15 ml | [60203419](https://www.doterra.com/BR/pt_BR/p/lemon-oil) | doterra-lemon-limao-siciliano | 134988 | 264/64/264/64 |
| dōTERRA | Peppermint – Hortelã-pimenta | Óleos essenciais | 15 ml | [60203323](https://www.doterra.com/BR/pt_BR/p/peppermint-oil) | doterra-peppermint-hortela-pimenta | 140220 | 264/64/264/64 |
| dōTERRA | Copaiba – Copaíba | Óleos essenciais | 15 ml | [60203605](https://www.doterra.com/BR/pt_BR/p/copaiba-oil) | doterra-copaiba-copaiba | 129574 | 264/64/264/64 |
| dōTERRA | Melaleuca – Tea Tree | Óleos essenciais | 15 ml | [60203421](https://www.doterra.com/BR/pt_BR/p/melaleuca-tea-tree-oil) | doterra-melaleuca-tea-tree | 137738 | 264/64/264/64 |

Cinco itens por grupo. Os dez pedidos diretos via urllib para Biozenthi e Herbia retornaram 403. A leitura pública alternativa das dez páginas permitiu conferir os SKU e referências. As cinco páginas dōTERRA responderam HTTP 200 com código e 15 ml correspondentes. As versões públicas consultadas podem ser armazenadas em cache. Nenhuma troca evidente de produto, imagem ou código. Nomes abreviados mantêm a identificação. Biozenthi agrupa Piugene e Onface conforme a documentação. As apresentações da tabela refletem o cadastro local, sujeitas à validação comercial.

Busca pelos 15 códigos levou aos itens esperados. Lavanda encontrou duas marcas. geranio encontrou HER3068. Com Herbia e Aromaterapia, o resultado único persistiu ao recarregar a URL com q, marca e categoria. Trocar para doterra exibiu o estado vazio. Limpar filtros devolveu os 15 e retirou os parâmetros. Entrada direta pelas três marcas retornou 5/5/5. Parâmetros de marca e categoria são comparados às opções existentes.

## 7. Imagens — Aprovado tecnicamente

Pillow decodificou 15/15 WebP de 800 × 800, todos com alpha entre 0 e 255. Margens medidas pela caixa dos pixels com alpha não nulo, na ordem esquerda, superior, direita e inferior. Altura útil constante de 672 px. A espuma tem centro da caixa 32 px à direita do eixo, compatível com o bico assimétrico. Nenhum corte no limite da tela de imagem. A grade visual dos 15 no Chromium mostrou rótulos distintos, sem fundo retangular ou deformação evidente. object-fit contain preserva proporções. Detalhes finos dos rótulos não são legíveis em todas as miniaturas. Não testado em escala de impressão, nem contra arquivos mestres para conferir cor, microtexto e bordas pixel a pixel.

## 8. Testes e revisão de código — Aprovado com ajustes de manutenção

Node.js 22.20.0. node --check nos cinco JS e no CJS sem erro. node --test tests/*.test.cjs retornou **4 aprovados, 0 reprovados, 0 ignorados**. Cobertura da suíte em tests/catalogo.test.cjs:

1. Quantidade e unicidade de IDs e códigos.
2. Acentos, marca, código e combinação sem resultado.
3. Cabeçalhos RIFF/WEBP e prefixo HTTPS.
4. Existência local de href e src em quatro HTML, inclusive CSS e JS.

Os testes adicionais de navegador e decodificação complementam esses quatro e não entram no placar. Playwright Python com Chromium 148.0.7778.96 instalado, em modo headless. Servidor HTTP Python limitado ao loopback, portas efêmeras, inclusive localhost:61641, com mapeamento local de /carol/ para a raiz. Servidores de teste encerrados.

Scripts defer em ordem, menu isolado, configuração e dados globais CAROL_CONFIG e CAROL_PRODUCTS, núcleo CAROL_CATALOG também exportável para Node e app em função isolada. Não foram identificadas funções sem chamada, eventos duplicados no mesmo alvo ou seletores JS sem elemento nas rotas atuais. Os listeners finais dependem do diálogo existir nas quatro páginas. Se o cadastro faltar, a lista assume array vazio. Falha do núcleo impede filtragem. replaceState tem tratamento de exceção. A cópia alternativa depende de execCommand, sem segundo tratamento caso lance exceção. Hipóteses de indisponibilidade, sem falha espontânea observada.

CSS com classes compartilhadas, baixa especificidade em geral, exceção localizada em #related-products h2. Estados hover em links de navegação, botões e cartões, foco global. Os pontos de mudança de 48rem, 56rem e 72rem controlam navegação, hero e grade. A10 e A11 detalham redundâncias.

## 9. Responsividade — Requer ajuste

24 combinações de página e viewport em pixels CSS, com a primeira ficha e seu diálogo. Medição de scrollWidth do documento menos innerWidth, colunas computadas e inspeção de controles. O recorte interno das decorações do arco e dos cartões é intencional.

| Resolução | Menu | Hero | Grade | Excesso horizontal nas 4 páginas | Observação |
|---|---|---|---:|---:|---|
| 360 × 800 | móvel | empilhado | 2 | 0 px | Ficha em coluna, observar A07 |
| 390 × 844 | móvel | empilhado | 2 | 0 px | Filtros empilhados |
| 768 × 1024 | horizontal | empilhado | 3 | 0 px | Filtros cortados internamente |
| 1024 × 768 | horizontal | lado a lado | 3 | 0 px | Ficha em duas colunas |
| 1440 × 900 | horizontal | lado a lado | 4 | 0 px | Hero e grade alinhados |
| 1920 × 1080 | horizontal | lado a lado | 4 | 0 px | Conteúdo limitado a 1344 px |

Botões de consulta alcançáveis, diálogo com foco inicial e sem excesso horizontal nas seis larguras. Rodapé e grupos de ações permitem quebra de linha. Avaliação por viewport em retrato e paisagem, sem teclado virtual ou rotação física. Testes funcionais com todos os IDs separados da matriz de larguras.

## 10. Acessibilidade — Requer ajuste

HTML com header, nav nomeadas, main focável, section e footer. Tab e Enter no link de salto levaram a main-content. Em 360 e 390 px, abrir o menu alterou aria-expanded para true e moveu o foco para Início. Escape retornou ao botão. menu.js também controla Tab e Shift+Tab e fecha ao passar para desktop. aria-current nas páginas principais, sem item marcado na ficha. Filtros envolvidos em label, textarea e botão de fechar nomeados, diálogo com aria-labelledby. Fotos decorativas do hero e imagens redundantes nos links têm alt vazio. Na ficha o alt contém o nome. Home e relacionados usam H2 antes dos H3. Ver A04 e A05.

Razões calculadas pela luminância relativa sRGB dos pares CSS. Texto claro sobre verde 12,04:1, texto secundário sobre fundo 6,18:1 e sálvia textual 5,93:1. Ver A06 para foco e limites. prefers-reduced-motion reduz transições, animações e rolagem suave. Não houve ensaio com tecnologia assistiva ou certificação formal.

## 11. Segurança e dados — Aprovado no escopo estático

Leitura dos arquivos ativos sem credenciais, tokens, contato pessoal indevido ou uso de innerHTML identificados. Inputs e parâmetros passam por value, textContent, criação de nós, comparação de IDs e URLSearchParams. Nenhum caminho evidente de interpretação de HTML fornecido pelo usuário. Os destinos de referência são HTTPS fixos no cadastro. Links em nova aba usam noopener noreferrer. Preservar a origem confiável dos dados, pois o href da fonte é atribuído diretamente. Revisão estática limitada à versão atual.

Em assets/js/config.js:3 o contato está vazio. Nas 15 fichas o WhatsApp permaneceu oculto. app.js:141–157 retira caracteres não numéricos, aceita de 10 a 15 dígitos e monta wa.me com encodeURIComponent a cada edição. A regra só verifica comprimento após limpeza. Não confirma DDI, titularidade ou conta ativa. **Não testado** com número válido, inclusive atualização do href real, para respeitar a ausência de telefone confirmado. Sem envio.

Cópia testada com simulação em memória para preservar a área de transferência. A função recebeu a mensagem completa. Rejeição da API com execCommand retornando false acionou foco, seleção e instrução de cópia manual. A03 registra a inconsistência após editar. Nenhum preço, promessa de estoque, condição de venda ou alegação terapêutica independente identificada. Nomes comerciais continuam sujeitos a aprovação.

## 12. Performance — Requer ajuste

Soma dos tamanhos em disco dos 33 arquivos antes deste relatório, sem .git, compressão HTTP ou cache. Total **1.918.669 bytes**, dos quais **1.860.056 bytes** em WebP (96,9%), 14.072 em CSS e 19.344 em JS. Fotos de 54.930 a 203.372 bytes. Três imagens imediatas do hero somam 293.332 bytes. Cards usam lazy loading, imagem principal da ficha carrega imediatamente. Dimensões explícitas e aspect-ratio reservam espaço depois da criação dos elementos. Cinco folhas bloqueiam a renderização e cinco scripts usam defer por página. O peso em disco não equivale ao tráfego inicial.

PerformanceObserver instalado antes da navegação, entradas layout-shift sem interação recente. Na matriz, amostra de 120 ms após carregamento ou ação, observou-se 0,2175 na ficha de 360 px e zero nas demais combinações. Nova série de quatro aberturas de 350 ms sem interação identificou o rodapé na primeira e zero nas três seguintes. Amostras locais curtas, sem aferição de métricas de campo ou rede móvel.

## 13. SEO e publicação — Requer ajuste

Quatro documentos com pt-BR, UTF-8, viewport, título e descrição por rota. Rotas relativas funcionaram na raiz de entrada e sob /carol/ no servidor local. Estrutura compatível com hospedagem estática em subdiretório. GitHub Pages real, domínio e indexação externa não testados. Favicon ausente. A ficha gera título e H1 apenas com JS. Todos os IDs partilham descrição e HTML inicial, sem canonical específico. O servidor entrega 200 inclusive para ID desconhecido. O aviso noscript orienta ativação do JS.

## 14. Problemas confirmados por prioridade

**P0 crítico e P1 alto** — nenhuma ocorrência confirmada. Cada linha abaixo representa um achado. As referências de linha correspondem ao commit auditado.

| ID | Nível | Arquivo e linha | Evidência e reprodução | Impacto | Correção recomendada |
|---|---|---|---|---|---|
| A01 | P2 | assets/css/catalogo.css:11–13,23–26 | Abrir catálogo a 768 px. Os dois textos padrão terminam sob a seta. Categoria mede 123 px internos para 137 px de conteúdo. | Dificulta reconhecer o filtro atual. | Usar duas colunas nessa faixa ou adiar a linha de quatro campos e reservar espaço para a seta. |
| A02 | P2 | pages/produto.html:33 e assets/js/app.js:6 | Abrir ?marca=doterra, entrar no primeiro produto e usar Voltar ao catálogo. O href fixo retorna aos 15. | Perde busca e seleção. | Transportar apenas q, marca e categoria validados para reconstruir a volta local. |
| A03 | P2 | assets/js/app.js:157–167 | Copiar com sucesso e editar a mensagem. A confirmação Mensagem copiada permanece. | Pode levar ao envio de uma versão anterior. | Limpar o status no input e confirmar apenas a versão efetivamente copiada. |
| A04 | P2 | assets/js/app.js:26–30 e pages/catalogo.html:41 | Inspecionar títulos do catálogo. O H1 é seguido por H3 dos produtos sem H2 intermediário. | Navegação por títulos menos previsível. | Usar H2 nos cartões dessa rota ou inserir H2 para resultados. |
| A05 | P2 | pages/produto.html:35 e assets/js/app.js:98–101 | Abrir sem ID ou com id=xx. O aviso é parágrafo e falta H1. | Dificulta identificar o estado de erro por título. | Exibir H1 descritivo e ajustar document.title no erro. |
| A06 | P2 | assets/css/tokens.css:13–14, base.css:74–77 e components.css:46–50 | Tab até o link do rodapé. Foco #315C47 contra #213A31 tem 1,61:1. Borda #BCB8A8 sobre #FFFDF7 nos filtros tem 1,96:1. | Contornos discretos dificultam localizar foco e campos. | Aplicar foco claro no rodapé e reforçar bordas dos controles até ao menos 3:1 com o entorno. |
| A07 | P2 | pages/produto.html:34 e assets/js/app.js:95–132 | Abrir a primeira ficha a 360 × 800 em contexto novo e observar layout-shift. Rodapé deslocado com valor 0,2175 em uma de quatro repetições. | Salto visual intermitente. | Reservar espaço inicial para a ficha e repetir medições com cache frio. |
| A08 | P3 | assets/css/tokens.css:3,9–11 | Comparar tokens com a referência. Fundo #FBF8F1 e ouro #A68551 divergem de #F6F2E9 e #B69158. | Variação de identidade. | Validar amostras com Carol e preservar contraste do texto. |
| A09 | P3 | pages/produto.html:6–7, assets/js/app.js:101 e head dos quatro HTML | Comparar HTML inicial de dois IDs e procurar rel=icon. Título inicial e descrição genéricos, ícone ausente. | Menor distinção em abas, buscas e prévias sem JS. | Adicionar favicon e gerar metadados por produto em HTML estático antes de indexar. |
| A10 | P3 | index.html e pages/*.html:8–17 e diálogo final | Abrir Marcas e examinar recursos. Todas as páginas incluem home.css, núcleo de filtros e diálogo mesmo sem acionador. | Trabalho e manutenção redundantes. | Separar recursos por rota e proteger listeners antes de remover o diálogo das páginas sem consulta. |
| A11 | P3 | assets/css/tokens.css:9,18–23,28, base.css:66–71, components.css:3,34 | Procurar var() para color-sage, text-sm, text-xl, space-5, space-6 e z-menu. Não há consumo. line-height de títulos 0,95 é sobrescrito por 1,08. .brand-grid + h2 não encontra alvo. | Dificulta prever estilos efetivos. | Consolidar a regra dos títulos e remover ou documentar reservas e seletor inativo. |

### Hipóteses e limites fora da contagem

O deslocamento é medido. A inserção tardia da ficha é uma causa provável a confirmar com rastreamento. A resposta 403 do cliente HTTP isolado não comprova link quebrado. A fidelidade exata de cor e a legibilidade de todos os rótulos dependem dos mestres. A validação do telefone por comprimento pode aceitar dados incorretos. Nenhuma dessas hipóteses foi contada como nova falha.

## 15. Pendências da cliente — Bloqueado para uso comercial

- Confirmar nome comercial, paleta, agrupamento Biozenthi e seleção dos 15 produtos com códigos e apresentações.
- Aprovar preços, disponibilidade e condições de atendimento antes de qualquer divulgação comercial.
- Fornecer autorização de uso das fotos e marcas e originais para comparação.
- Confirmar WhatsApp com DDI e DDD. Validar destinatário e mensagem editada antes de liberar o canal.

## 16. Ordem recomendada de correção

1. Antes da apresentação, tratar A01–A03 e repetir a jornada de busca, retorno e consulta.
2. Corrigir A04–A07. Revisar teclado, contraste e estabilidade a frio nas seis resoluções.
3. Aprovar identidade e conteúdo, resolver A08–A11 e repetir a suíte e as 15 fichas.
4. Após confirmação comercial, validar contato em dispositivo real, cópia nativa, fallback e hospedagem em subdiretório.

## 17. Parecer de prontidão

**APTO COM RESSALVAS** para apresentação local da curadoria. Os quatro testes passaram, a navegação principal funciona e os 15 produtos têm ficha e imagem. A demonstração pode percorrer uma marca, abrir um produto e preparar a mensagem. Ressalvar o retorno sem filtros, o corte no tablet e a necessidade de copiar novamente após editar. Publicação comercial permanece bloqueada pelas confirmações da seção 15.
