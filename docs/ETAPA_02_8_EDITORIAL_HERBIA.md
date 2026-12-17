# Etapa 02.8 — Composição editorial Herbia

16/12/2026 · feat/catalogo-naturais-v1

## Arquivos e apresentação

- A pasta de origem carol_scherer_naturais/assets/img/herbia_espuma_limpeza_facial_home_produto contém dois PNGs de 1536 × 1024 px. A arte escolhida foi herbia_espuma_limpeza_facial_home_produto.png (2.269.693 bytes). O arquivo herbia_fundo_verde_salvia_v1.png contém apenas o cenário.
- assets/home/herbia_espuma_limpeza_facial_home_produto.png é um link físico NTFS para a composição original, confirmado com fsutil hardlink list. Os dois caminhos locais compartilham os mesmos dados. Editar o conteúdo por qualquer deles também alteraria o outro. O Git não preserva o vínculo físico em outro clone.
- assets/js/destaques.js associa a foto e o texto alternativo à espuma na Home. Marca, 50 ml, nome, descrição, abas e destino da ficha continuam iguais.
- assets/css/home.css compartilha medidas e tipografia entre as duas composições abertas. Piugene mantém a foto à esquerda e o acabamento âmbar. Herbia exibe o texto à esquerda e a foto à direita a partir de 768 px. A máscara CSS suaviza os primeiros 5% da borda esquerda. Em telas menores, a foto fica acima do texto e a transição passa à borda inferior. A imagem não foi espelhada nem recortada. A alternância de tons dos dois destaques restantes foi preservada.

## Testes

Revisão visual e funcional no Chromium 148 via Playwright em servidor local. A imagem foi decodificada nas seis larguras. A altura coincidiu com a do Piugene em todas elas, com proporção 3:2 e sem rolagem horizontal. Embalagem e ramos de lavanda permaneceram inteiros.

| Resolução | Foto Herbia em px, arredondada | Posição |
|---|---|---|
| 360 × 800 | 328 × 219 | Acima |
| 390 × 844 | 358 × 239 | Acima |
| 768 × 1024 | 353 × 236 | Direita |
| 1024 × 768 | 471 × 314 | Direita |
| 1440 × 900 | 528 × 352 | Direita |
| 1920 × 1080 | 528 × 352 | Direita |

- Contraste por luminância sRGB sobre o fundo marfim #F6F2E9. Título e link 10,96:1, texto secundário 5,86:1 e marca 5,63:1.
- Nas seis larguras, cliques, setas, Home e End selecionaram as abas da Herbia com foco visível sem alterar a seleção do Piugene. Tab alcançou o painel ativo e o link. Enter abriu a ficha da espuma.
- Ver catálogo completo abriu os 15 itens. Ficha e miniatura da espuma continuam usando herbia-espuma-de-limpeza-facial.webp.
- node --test tests/*.test.cjs passou nos quatro testes. node --check assets/js/destaques.js e git diff --check passaram. Servidores de teste encerrados.

## Pendências

Conferir a transição da foto no Safari e o carregamento em rede móvel real. Testes locais com dimensões simuladas. Status inicial conferido e alterações anteriores preservadas. Sem alterações nos arquivos originais, filtros, cadastro ou fichas. Sem commit, push ou publicação.
