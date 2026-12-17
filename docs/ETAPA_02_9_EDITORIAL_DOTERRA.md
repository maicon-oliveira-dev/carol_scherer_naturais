# Etapa 02.9 — Composição editorial dōTERRA

16/12/2026 · feat/catalogo-naturais-v1

## Imagens e arquivos alterados

Na pasta de origem carol_scherer_naturais/assets/img/Lavanda em luz dourada sobre travertino foram inspecionados dois arquivos PNG de 1536 × 1024 px. O fundo Lavanda em luz dourada sobre travertino.png ficou separado, sem alteração ou referência na Home.

- assets/home/doterra_lavender_lavanda_home_produto.png usa a composição com o frasco, de 2.210.282 bytes. Um link físico NTFS confirmado por fsutil permite servir o arquivo sem duplicar os dados locais. Os dois caminhos apontam para o mesmo conteúdo. Editar a imagem por um deles afeta o outro. O Git não recria o vínculo em outro clone.
- assets/js/destaques.js associa a composição exclusivamente ao destaque doterra-lavender-lavanda. Nome, marca dōTERRA e apresentação de 15 ml vêm do cadastro. Descrição, abas e link foram mantidos.
- assets/css/home.css usa o tamanho da composição Piugene com fundo lavanda sobre marfim. A máscara CSS suaviza a borda direita e conserva a visibilidade dos ramos. No celular, a transição fica na base da imagem. O último destaque mantém sua área de foto em sálvia.
- docs/ETAPA_02_9_EDITORIAL_DOTERRA.md registra a entrega e a validação.

## Validação

Revisão visual e testes em Chromium 148 via Playwright em servidor local. A fotografia foi decodificada nas seis larguras, com a mesma altura do Piugene e proporção 3:2. Frasco e ramos visíveis, sem espelhamento, distorção ou rolagem horizontal.

| Resolução | Imagem em px, arredondada | Posição |
|---|---|---|
| 360 × 800 | 328 × 219 | Acima |
| 390 × 844 | 358 × 239 | Acima |
| 768 × 1024 | 353 × 236 | Esquerda |
| 1024 × 768 | 471 × 314 | Esquerda |
| 1440 × 900 | 528 × 352 | Esquerda |
| 1920 × 1080 | 528 × 352 | Esquerda |

- Contraste estimado pela luminância sRGB contra o tom mais escuro do fundo textual, #EADFE9. Título e link 9,47:1, texto secundário 5,06:1 e marca 4,86:1.
- Nas seis resoluções, cliques, setas, Home e End alternaram as três abas com foco visível. As escolhas anteriores em Piugene e Herbia permaneceram intactas. Tab alcançou o painel ativo e o link. Enter abriu pages/produto.html?id=doterra-lavender-lavanda.
- Ver catálogo completo exibiu 15 produtos. Ficha e miniatura continuam usando assets/img/produtos/doterra/doterra-lavender-lavanda.webp.
- node --test tests/*.test.cjs retornou 4 aprovações e 0 falhas. node --check assets/js/destaques.js e git diff --check passaram. Servidores locais encerrados.

## Preservação e pendências

Git conferido antes das alterações. Trabalho local anterior preservado. Sem mudanças no cadastro, filtros, fichas, imagens originais ou apresentações aprovadas de Piugene e Herbia. Sem commit, push ou publicação.

Testes restritos ao Chromium em dimensões simuladas. Conferir a máscara no Safari e o carregamento da imagem em rede móvel real antes da publicação.
