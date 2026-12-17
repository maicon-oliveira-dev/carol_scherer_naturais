# Etapa 02.7 — Composição editorial Piugene

16/12/2026 · feat/catalogo-naturais-v1

## Fotografia

A pasta de origem em carol_scherer_naturais/assets/img/Piugene Sérum Vitamina C_home_produto contém dois PNGs de 1536 × 1024 px. A inspeção visual mostrou que piugene_fundo_ambar_v1.png contém apenas o cenário. A composição selecionada foi **piugene_serum_composicao_v1.png**, de 2.161.232 bytes, com o frasco, a pedra e a romã.

O caminho assets/home/piugene_serum_composicao_v1.png é um link físico NTFS para o arquivo original, confirmado com fsutil hardlink list. Os dois caminhos compartilham os mesmos dados locais. Não editar o conteúdo por nenhum deles sem considerar o efeito sobre o outro. O Git trata a imagem como arquivo comum e não preserva o vínculo físico em outro clone.

## Alterações

- assets/js/destaques.js coloca o artigo Piugene antes da moldura dos outros três destaques, dentro da mesma seção. A fotografia editorial tem dimensões explícitas, carregamento sob demanda e texto alternativo. Nome, marca Biozenthi, volume de 30 ml e descrição foram preservados.
- assets/css/home.css aplica fundo âmbar suave, título de 26 a 34 px e texto de 15 a 17 px. A composição não tem moldura nem sombra. Uma máscara CSS suaviza a extremidade próxima ao texto. A alternância das fotos restantes foi ajustada para conservar os tons anteriores.

## Validação

Chromium 148 via Playwright em servidor local. A fotografia foi decodificada nas seis resoluções. Proporção 3:2, sem distorção, corte do frasco ou da romã e sem rolagem horizontal. Dimensões aproximadas em pixels CSS.

| Resolução | Imagem exibida | Posição |
|---|---|---|
| 360 × 800 | 328 × 219 | Acima |
| 390 × 844 | 358 × 239 | Acima |
| 768 × 1024 | 353 × 236 | Esquerda |
| 1024 × 768 | 471 × 314 | Esquerda |
| 1440 × 900 | 528 × 352 | Esquerda |
| 1920 × 1080 | 528 × 352 | Esquerda |

- Contraste estimado por luminância sRGB sobre o tom mais escuro do fundo textual (#F4DFC9). Título e link 9,48:1, texto secundário 5,07:1 e marca 4,87:1.
- As três abas responderam a cliques, setas, Home e End nas seis larguras. Tab alcançou painel e link. Enter abriu a ficha correta. Ver catálogo completo mostrou 15 itens. A ficha e a miniatura do sérum continuam usando o WebP original.
- node --test tests/*.test.cjs registrou 4 aprovações e 0 falhas. node --check assets/js/destaques.js e git diff --check passaram. Servidores de teste encerrados.

## Limites e pendências

Status inicial conferido e alterações anteriores preservadas. Hero, marcas, demais produtos, filtros e fichas sem alterações de conteúdo. Sem commit, push ou publicação. A validação ficou restrita ao Chromium com larguras simuladas. Conferir a máscara em Safari e o carregamento do PNG em rede móvel antes da publicação.
