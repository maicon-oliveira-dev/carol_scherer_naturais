# Etapa 02.10 — Gel Creme Facial Triplo Ácido Hialurônico Herbia

16/12/2026 · feat/catalogo-naturais-v1

## Fotografia e arquivos alterados

A pasta de origem Gel Creme Facial Triplo Ácido Hialurônico continha apenas herbia_gel_creme_facial_triplo_acido_hialuronico_home_produto.png. A inspeção confirmou a embalagem e a flor rosa no PNG de 1536 × 1024 px, com 2.057.014 bytes. Não havia arquivo de fundo separado nessa pasta.

- assets/home/herbia_gel_creme_facial_triplo_acido_hialuronico_home_produto.png é um link físico NTFS confirmado por fsutil. Os dois caminhos compartilham os mesmos dados locais. Editar a imagem por um caminho afeta o outro. O Git não conserva o vínculo físico em outro clone.
- assets/js/destaques.js associa a foto e o texto alternativo à apresentação da Home pelo ID herbia-gel-creme-facial-triplo-acido-hialuronico. O cadastro continua fornecendo Herbia, 50 g e o nome do produto. Descrição, abas e destino da ficha foram mantidos.
- assets/css/home.css aplica a mesma escala, tipografia e transição da espuma Herbia. Em telas largas a máscara suaviza os primeiros 5% da borda esquerda. No celular a transição passa à base da imagem. O contêiner antigo de cards fica oculto quando vazio, sem moldura residual.
- docs/ETAPA_02_10_EDITORIAL_GEL_HERBIA.md registra a entrega.

## Validação

Revisão visual e testes locais no Chromium 148 com Playwright. O PNG foi decodificado nas seis resoluções, com proporção 3:2 e altura igual à foto do Piugene. Embalagem e flor inteiras, sem deformação ou rolagem horizontal.

| Resolução | Foto em px, arredondada | Posição |
|---|---|---|
| 360 × 800 | 328 × 219 | Acima |
| 390 × 844 | 358 × 239 | Acima |
| 768 × 1024 | 353 × 236 | Direita |
| 1024 × 768 | 471 × 314 | Direita |
| 1440 × 900 | 528 × 352 | Direita |
| 1920 × 1080 | 528 × 352 | Direita |

- Contraste por luminância sRGB sobre o marfim #F6F2E9. Título e link 10,96:1, texto secundário 5,86:1 e marca 5,63:1.
- Nas seis larguras, as três abas responderam a cliques, setas, Home e End, com foco visível. As seleções de Piugene, espuma Herbia e dōTERRA permaneceram independentes. Tab alcançou o painel ativo e Conhecer produto. Enter abriu a ficha correta.
- Ver catálogo completo exibiu 15 produtos. Ficha e miniatura do gel mantiveram o WebP original.
- node --test tests/*.test.cjs retornou 4 aprovados e 0 reprovados. node --check assets/js/destaques.js e git diff --check passaram. Servidores de teste encerrados.

## Preservação e pendências

Status inicial verificado e alterações locais anteriores preservadas. Sem mudanças nas três apresentações aprovadas, nas imagens originais, no cadastro, nas fichas ou nos filtros. Sem commit, push ou publicação.

A revisão usou dimensões simuladas no Chromium. Conferir o acabamento no Safari móvel e o carregamento dos PNGs em rede móvel real antes da publicação.
