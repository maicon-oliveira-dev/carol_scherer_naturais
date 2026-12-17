# Etapa 03.3 — Fichas editoriais dos 15 produtos

17/12/2026 · `feat/catalogo-naturais-v1` · Referências locais das etapas 03.0, 03.1, 03.2 e 03.2.1

## Implementação

- `pages/produto.html` carrega `assets/js/fichas.js` apenas na página individual e oferece um modelo único com três painéis. O novo arquivo reúne resumo, textos, linha opcional, formato da embalagem e referências alternativas por ID.
- `assets/js/app.js` monta a ficha a partir do cadastro e dos textos, identifica a marca por `marcaSlug` e apresenta até três outros produtos da mesma marca na ordem do catálogo. Só separa a linha do título quando ela está declarada. O nome integral continua na consulta e no texto alternativo.
- `assets/css/produto.css` preserva o marfim e âmbar da Biozenthi. A Herbia usa sálvia e creme com fundo mais escuro atrás das embalagens claras. A dōTERRA combina lavanda e areia com luz quente. As variáveis de marca controlam também os destaques e a sombra. O recorte ocupa 82% do lado do cenário por padrão, 83% nas embalagens altas e 72% nos óleos. A sombra acompanha a escala sem animação.
- O título varia de 28,8 a 48 px. Nos celulares, marca e título vêm antes da foto centralizada. A partir de 768 px a fotografia fica à esquerda, limitada a 460 px. Não há CSS por ID, novos recortes ou cópias de imagens de produto.
- O cadastro, as imagens, a configuração, a Home e o catálogo não foram editados nesta etapa. O estado local anterior foi preservado.

## Fontes editoriais

Referências oficiais por código, consultadas em 17/12/2026. O texto do sérum vem da revisão da etapa 03.2. Para Biozenthi e Herbia foram usadas descrição, composição e orientações disponíveis nas páginas da marca. Para dōTERRA foram conferidos os códigos nas fichas brasileiras em PDF, pois a consulta às páginas cadastradas retornou erro. O link exibido na ficha aponta ao PDF nesses cinco casos.

| Código | Marca | Produto e fonte | Apresentação |
|---|---|---|---|
| 1655 | Biozenthi | [Piugene Sérum Vitamina C 50%](https://biozenthi.com.br/produtos/piugene-serum-vitamina-c-50-nanoencapsulada-30ml/) | 30 ml |
| 1688 | Biozenthi | [Onface Protetor Solar Facial FPS 65](https://biozenthi.com.br/produtos/onface-protetor-solar-facial-fps-65-uva-pf-23-50g/) | 50 g |
| 1012 | Biozenthi | [Condicionador com Óleo de Coco](https://biozenthi.com.br/produtos/condicionador-oleo-de-coco-hidratacao-e-nutricao-para-cabelos-opacos-e-danificados-200ml/) | 200 ml |
| 1714 | Biozenthi | [Piugene Desodorante Roll-on Neem + Niacinamida](https://biozenthi.com.br/produtos/piugene-desodorante-roll-on-natural-neem-niacinamida-sem-aluminio-alcool-metais-pesados-parabenos-triclosan-e-gluten-65ml/) | 65 ml |
| 789 | Biozenthi | [Hidratante Nutritivo Corporal](https://biozenthi.com.br/produtos/hidratante-nutritivo-corporal-com-oleo-de-abacate-semente-de-uva-e-vitamina-e-250ml/) | 250 ml |
| HER3054 | Herbia | [Espuma de Limpeza Facial](https://www.herbia.com.br/espuma-de-limpeza-facial) | 50 ml |
| HER2516 | Herbia | [Gel Creme Facial Triplo Ácido Hialurônico](https://www.herbia.com.br/face-e-corpo/skincare/gel-creme-facial-triplo-acido-hialuronico) | 50 g |
| HER1006 | Herbia | [Desodorante Cristal 100 g Rosqueável](https://www.herbia.com.br/face-corpo/desodorante-natural-vegano-kristal-stick-em-pedra-100g/) | 100 g |
| HER3050 | Herbia | [Óleo Essencial Lavanda 40/42](https://www.herbia.com.br/aromaterapia/oleo-essencial-lavanda-40-42/) | 10 ml |
| HER3068 | Herbia | [Óleo Essencial de Gerânio](https://www.herbia.com.br/cabelo/oleo-essencial-geranio-5ml) | 5 ml |
| 60203327 | dōTERRA | [Lavender – Lavanda](https://media.doterra.com/br-otg/pt/pips/lavender-oil.pdf#page=1) | 15 ml |
| 60203419 | dōTERRA | [Lemon – Limão-siciliano](https://media.doterra.com/br-otg/pt/pips/lemon-oil.pdf#page=1) | 15 ml |
| 60203323 | dōTERRA | [Peppermint – Hortelã-pimenta](https://media.doterra.com/br-otg/pt/pips/peppermint-oil.pdf#page=1) | 15 ml |
| 60203605 | dōTERRA | [Copaiba – Copaíba](https://media.doterra.com/br-otg/pt/pips/copaiba-oil.pdf#page=1) | 15 ml |
| 60203421 | dōTERRA | [Melaleuca – Tea Tree](https://media.doterra.com/br-otg/pt/pips/melaleuca-tea-tree-oil.pdf#page=1) | 15 ml |

## Capturas e testes

Cada painel mostra a primeira tela dos 15 IDs em três linhas, na ordem Biozenthi, Herbia e dōTERRA. As imagens são capturas reduzidas das janelas do Chrome em servidor HTTP local.

| Celular | Tablet e desktop | Telas largas |
|---|---|---|
| [360 × 800](etapa-03-3/360x800.jpg) | [768 × 1024](etapa-03-3/768x1024.jpg) | [1440 × 900](etapa-03-3/1440x900.jpg) |
| [390 × 844](etapa-03-3/390x844.jpg) | [1024 × 768](etapa-03-3/1024x768.jpg) | [1920 × 1080](etapa-03-3/1920x1080.jpg) |

- Playwright em Chrome headless passou nas 90 combinações. As três abas exibiram texto sem rolagem horizontal. Conferidos também marca, imagem, limite de largura e três links da mesma marca sem autorreferência. A inspeção visual contemplou as embalagens claras e escuras.
- Comparação da página inteira do Piugene com 03.2.1 antes de reduzir as capturas. Cinco resultados idênticos pixel a pixel. Em 1440 × 900, a diferença máxima em escala de cinza foi de 4 em 255, sem deslocamento visível.
- Em 360 × 800, nos 15 IDs, a seta esquerda a partir de Sobre selecionou Como usar, Tab alcançou o painel, Enter abriu a consulta com o nome correto e Escape restaurou o foco. WhatsApp oculto sem configuração. Um segundo teste simulou a configuração dos 15 links e conferiu o texto editado com acentos e caractere especial sem abrir o destino.
- A cópia foi verificada com uma implementação simulada da área de transferência no piloto. O percurso catálogo filtrado → Piugene → relacionado → catálogo restaurou busca, marca e categoria. O ID inexistente mostrou o aviso. O primeiro roteiro ainda procurava a classe antiga do piloto. A execução final usou a classe compartilhada e conferiu o ID na URL.
- `node --test tests/*.test.cjs` passou nos quatro testes anteriores e no novo `tests/fichas.test.cjs`, que confere IDs, campos, linhas e domínios das fontes. Zero falhas. `git diff --check` passou.

## Pendências para 03.4

1. Revalidar as páginas de produto da dōTERRA e confrontar as fichas técnicas com os rótulos brasileiros atuais. O conteúdo dos sete óleos limita o modo de uso à aromatização. Não ampliar para outras vias sem revisão das advertências específicas de cada apresentação.
2. Conferir os rótulos físicos e a versão comercial dos demais itens antes de ampliar alegações ou reproduzir listas completas de ingredientes. No cristal Herbia, manter a composição declarada de alúmen de potássio e evitar alegações de ausência de alumínio até esclarecer a divergência no título da página.
3. Confirmar o número de atendimento com Carol. Não houve envio, teste real do WhatsApp ou validação desta etapa em aparelhos físicos, leitores de tela e outros motores de navegador.
