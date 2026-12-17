# Etapa 05.2 — Expansão editorial das 15 fichas

17/12/2026 · Carol Scherer Naturais · [Auditoria 05.0](ETAPA_05_0_AUDITORIA_RITUAIS.md) · [Piloto 05.1](ETAPA_05_1_ROTINA_EDITORIAL_PIUGENE.md)

## Resultado e decisões

Quatro fichas faciais compartilham a composição de limpeza, sérum, hidratação e proteção. Cada uma identifica a etapa atual e oferece três destinos distintos. A abertura informa que a sequência é uma sugestão editorial diurna e que os fabricantes não confirmaram a compatibilidade conjunta. A Herbia cita outro sérum na página da espuma. A Biozenthi situa o Piugene antes de cremes e protetores. As fontes não estabelecem a ordem específica entre o gel Herbia e o Onface.

As outras onze fichas receberam guias de produto único. A revisão não encontrou fundamento para combinar esses itens em uma sequência. Há um guia corporal, um capilar, dois de higiene e sete de óleos essenciais. Cada guia traz uma única fotografia, identificação do produto, modo de uso e cuidados. Na tela larga, a foto fica à direita em contraponto à imagem principal à esquerda. A rotina facial mantém a alternância por etapa. No celular, a leitura é vertical. A iluminação usa as paletas das fichas e os recortes originais em áreas 4:3. Não há animação contínua.

## Arquivos e preservação

Branch `feat/catalogo-naturais-v1`, HEAD `1223c0e9f2685e6d5d53d11e7bafeed27b549dae`. O estado verificado antes das edições já incluía alterações locais e arquivos não rastreados das etapas anteriores.

- `assets/js/rotinas.js` associa os quatro IDs à sequência, define os guias individuais por ID e reaproveita o modo de uso de `CAROL_FICHAS` quando aplicável.
- `assets/js/app.js` usa o componente existente para ambos os formatos. No guia, a numeração é omitida e o produto atual não recebe um link para si. Os relacionados excluem os IDs efetivamente exibidos.
- `pages/produto.html` inclui a ressalva sobre compatibilidade no modelo compartilhado. `assets/css/rotinas.css` define os ajustes dos guias sem alterar a abertura das fichas.
- `tests/rotinas.test.cjs` atualiza o teste de exclusividade do piloto para os quatro IDs e acrescenta cobertura dos onze guias, dos sete óleos e do aviso de Lemon. As capturas ficam em `docs/etapa-05-2/`.
- Sem edição da Home, Marcas, Catálogo, cadastro, textos das abas ou imagens. A mudança no script compartilhado fica na montagem da seção de produto. Sem commit, push ou publicação.

## Mapa e fontes

Conferência das 15 páginas ou fichas técnicas brasileiras em 17/12/2026. O código abre a ficha local. O nome abre a fonte oficial. Para Biozenthi e Herbia, conferir “Modo de usar”, precauções ou perguntas frequentes indicadas. Para dōTERRA, consultar a primeira página do PDF correspondente ao código. As orientações de aromatização em aparelho elétrico foram verificadas separadamente nos sete itens. As apresentações Herbia indicam cinco gotas e as cinco fichas dōTERRA indicam três a quatro. A aplicação na pele não foi incluída como modo de uso dos óleos. O alerta específico de Lemon foi mantido como precaução.

| Ficha | Referência oficial | Conteúdo utilizado |
|---|---|---|
| [1655](../pages/produto.html?id=biozenthi-piugene-serum-vitamina-c-50) | [Biozenthi · Piugene Sérum Vitamina C 50% · 30 ml](https://biozenthi.com.br/produtos/piugene-serum-vitamina-c-50-nanoencapsulada-30ml/) | Facial 02 · Sérum. Pele limpa e seca, antes de creme e protetor. |
| [1688](../pages/produto.html?id=biozenthi-onface-protetor-solar-facial-fps-65) | [Biozenthi · Onface Protetor Solar Facial FPS 65 · 50 g](https://biozenthi.com.br/produtos/onface-protetor-solar-facial-fps-65-uva-pf-23-50g/) | Facial 04 · Proteção. Aplicação generosa no rosto seco e reaplicação. |
| [1012](../pages/produto.html?id=biozenthi-condicionador-com-oleo-de-coco) | [Biozenthi · Condicionador com Óleo de Coco · 200 ml](https://biozenthi.com.br/produtos/condicionador-oleo-de-coco-hidratacao-e-nutricao-para-cabelos-opacos-e-danificados-200ml/) | Capilares · Comprimento e pontas após lavagem, pausa e enxágue. Precauções sobre olhos e irritação. |
| [1714](../pages/produto.html?id=biozenthi-piugene-desodorante-roll-on-neem-niacinamida) | [Biozenthi · Piugene Desodorante Roll-on Neem + Niacinamida · 65 ml](https://biozenthi.com.br/produtos/piugene-desodorante-roll-on-natural-neem-niacinamida-sem-aluminio-alcool-metais-pesados-parabenos-triclosan-e-gluten-65ml/) | Higiene · Agitar, usar em axilas limpas e secas e aguardar secagem. Precauções sobre pele lesionada e irritação. |
| [789](../pages/produto.html?id=biozenthi-hidratante-nutritivo-corporal) | [Biozenthi · Hidratante Nutritivo Corporal · 250 ml](https://biozenthi.com.br/produtos/hidratante-nutritivo-corporal-com-oleo-de-abacate-semente-de-uva-e-vitamina-e-250ml/) | Corporais · Pequena quantidade, massagem até absorção e reaplicação conforme necessidade. |
| [HER3054](../pages/produto.html?id=herbia-espuma-de-limpeza-facial) | [Herbia · Espuma de Limpeza Facial · 50 ml](https://www.herbia.com.br/espuma-de-limpeza-facial) | Facial 01 · Limpeza. Aplicação em pele seca, pausa aproximada de um minuto e enxágue. |
| [HER2516](../pages/produto.html?id=herbia-gel-creme-facial-triplo-acido-hialuronico) | [Herbia · Gel Creme Facial Triplo Ácido Hialurônico · 50 g](https://www.herbia.com.br/face-e-corpo/skincare/gel-creme-facial-triplo-acido-hialuronico) | Facial 03 · Hidratação. Massagem do centro para fora e absorção natural. |
| [HER1006](../pages/produto.html?id=herbia-desodorante-cristal-100-g-rosqueavel) | [Herbia · Desodorante Cristal 100 g Rosqueável · 100 g](https://www.herbia.com.br/face-corpo/desodorante-natural-vegano-kristal-stick-em-pedra-100g/) | Higiene · Umedecer o cristal, aplicar em axilas limpas e observar as condições de reaplicação. |
| [HER3050](../pages/produto.html?id=herbia-oleo-essencial-lavanda-40-42) | [Herbia · Óleo Essencial Lavanda 40/42 · 10 ml](https://www.herbia.com.br/aromaterapia/oleo-essencial-lavanda-40-42/) | Aromatização · Modo de usar e resposta sobre aplicação direta na pele. |
| [HER3068](../pages/produto.html?id=herbia-oleo-essencial-de-geranio) | [Herbia · Óleo Essencial de Gerânio · 5 ml](https://www.herbia.com.br/cabelo/oleo-essencial-geranio-5ml) | Aromatização · Modo de usar e resposta sobre diluição e sensibilidade. |
| [60203327](../pages/produto.html?id=doterra-lavender-lavanda) | [dōTERRA · Lavender – Lavanda · 15 ml](https://media.doterra.com/br-otg/pt/pips/lavender-oil.pdf#page=1) | Aromatização · Uso aromático e precauções de conservação e contato. |
| [60203419](../pages/produto.html?id=doterra-lemon-limao-siciliano) | [dōTERRA · Lemon – Limão-siciliano · 15 ml](https://media.doterra.com/br-otg/pt/pips/lemon-oil.pdf#page=1) | Aromatização · Uso aromático, conservação, contato e aviso de sol e UV por pelo menos 12 horas após aplicação na pele. |
| [60203323](../pages/produto.html?id=doterra-peppermint-hortela-pimenta) | [dōTERRA · Peppermint – Hortelã-pimenta · 15 ml](https://media.doterra.com/br-otg/pt/pips/peppermint-oil.pdf#page=1) | Aromatização · Uso aromático e precauções de conservação e contato. |
| [60203605](../pages/produto.html?id=doterra-copaiba-copaiba) | [dōTERRA · Copaiba – Copaíba · 15 ml](https://media.doterra.com/br-otg/pt/pips/copaiba-oil.pdf#page=1) | Aromatização · Uso aromático e precauções de conservação e contato. |
| [60203421](../pages/produto.html?id=doterra-melaleuca-tea-tree) | [dōTERRA · Melaleuca – Tea Tree · 15 ml](https://media.doterra.com/br-otg/pt/pips/melaleuca-tea-tree-oil.pdf#page=1) | Aromatização · Uso aromático e precauções de conservação e contato. |

## Evidência visual

Os seis painéis reúnem capturas reduzidas da seção editorial de cada produto na ordem da tabela, da esquerda para a direita, em cinco linhas de três. Cada painel documenta 15 combinações.

| Celular | Tablet e desktop | Telas largas |
|---|---|---|
| [360 × 800](etapa-05-2/360x800.jpg) | [768 × 1024](etapa-05-2/768x1024.jpg) | [1440 × 900](etapa-05-2/1440x900.jpg) |
| [390 × 844](etapa-05-2/390x844.jpg) | [1024 × 768](etapa-05-2/1024x768.jpg) | [1920 × 1080](etapa-05-2/1920x1080.jpg) |

Também foram salvas 16 capturas de página inteira.

| Produto | Celular | Desktop |
|---|---|---|
| Piugene Sérum Vitamina C 50% | [390 px](etapa-05-2/1655-390.jpg) | [1440 px](etapa-05-2/1655-1440.jpg) |
| Espuma de Limpeza Facial | [390 px](etapa-05-2/HER3054-390.jpg) | [1440 px](etapa-05-2/HER3054-1440.jpg) |
| Condicionador com Óleo de Coco | [390 px](etapa-05-2/1012-390.jpg) | [1440 px](etapa-05-2/1012-1440.jpg) |
| Hidratante Nutritivo Corporal | [390 px](etapa-05-2/789-390.jpg) | [1440 px](etapa-05-2/789-1440.jpg) |
| Piugene Desodorante Roll-on Neem + Niacinamida | [390 px](etapa-05-2/1714-390.jpg) | [1440 px](etapa-05-2/1714-1440.jpg) |
| Desodorante Cristal 100 g Rosqueável | [390 px](etapa-05-2/HER1006-390.jpg) | [1440 px](etapa-05-2/HER1006-1440.jpg) |
| Óleo Essencial Lavanda 40/42 | [390 px](etapa-05-2/HER3050-390.jpg) | [1440 px](etapa-05-2/HER3050-1440.jpg) |
| Lemon – Limão-siciliano | [390 px](etapa-05-2/60203419-390.jpg) | [1440 px](etapa-05-2/60203419-1440.jpg) |

## Testes executados

- `node --test tests/*.test.cjs` executou nove testes. Nove passaram, sem falhas ou omissões. `git diff --check` passou.
- Chrome 159.0.8154.59 headless com Playwright, servidor HTTP local e preferência de movimento reduzido. O roteiro temporário percorreu 15 IDs em seis janelas. **90 de 90 combinações aprovadas**, sem erros de console, exceções de página ou respostas HTTP de erro observadas no percurso.
- A cada combinação, foram checados ordem, presença única do marcador atual, URLs e filtros dos links, exclusão de repetições nos relacionados, URL da fonte, carregamento e geometria dos recortes, fundo em gradiente, disposição dos blocos e ausência de rolagem horizontal. As imagens da seção ficaram dentro do cenário. Os seis painéis passaram por inspeção visual.
- A seta esquerda selecionou Como usar. Tab alcançou painel, fonte, links da rotina e primeiro relacionado. Enter abriu a consulta com o produto correto. O teste editou a mensagem, conferiu a cópia em uma implementação simulada e usou Escape para devolver o foco. Com a configuração local vazia, o WhatsApp permaneceu oculto.
- Nas 90 combinações, o acesso à ficha usou código de busca, marca e categoria na URL. O retorno restaurou os três campos e um único resultado correto. Em 390 px foram percorridos também os 12 links direcionais entre as quatro fichas faciais, com retorno ao filtro de origem, e o caso de ID inválido.
- Em uma segunda rodada nas 15 fichas, os três painéis abriram por clique. Uma configuração temporária simulou o telefone e permitiu verificar o destino wa.me e a codificação de texto editado com acento e caractere especial. Nenhuma mensagem foi enviada e o arquivo de configuração não foi alterado.

## Pendências reais

Não foram inspecionados rótulos físicos nem confirmada a compatibilidade conjunta da rotina facial. Não foram acrescentadas misturas, alegações terapêuticas ou promessas de resultado. Revalidar os textos em mudanças de rótulo ou apresentação. Permanecem sem teste leitores de tela, dispositivos físicos, outros motores de navegador, área de transferência real e contato real no WhatsApp. Os links externos foram consultados como fontes, sem abrir cada link pelo navegador de teste. Não houve comparação visual completa da Home, Marcas ou Catálogo.
