# Etapa 02 — Home premium Carol Scherer Naturais

16/12/2026 · feat/catalogo-naturais-v1 · base 1223c0e

## Entrega

A fotografia ocupa toda a largura da abertura. A partir de 768 px, o texto fica à esquerda sobre um degradê verde que termina antes das embalagens. Em telas menores, a foto aparece primeiro, com enquadramento à direita, seguida do texto sobre fundo verde. Os dois links e os textos continuam em HTML. A faixa de marcas leva diretamente ao catálogo filtrado.

| Arquivo | Alteração |
|---|---|
| index.html | Substituição do arco, desenho e fotos avulsas pela fotografia com texto alternativo, prioridade alta de carregamento e dimensões explícitas. Nova faixa de marcas. |
| assets/css/home.css | Enquadramento, contraste, foco, botões e tipografia da faixa. |
| assets/home/hero-botanico.png | Cópia integral de Skincare botânico luxuoso em composição elegante.png, de carol_scherer_naturais/assets/home. PNG de 1860 × 846 px e 1.979.141 bytes. SHA-256 idêntico ao original. |
| docs/ETAPA_02_HOME_PREMIUM.md | Registro da entrega. |

O status inicial mostrava apenas docs/AUDITORIA_PRE_PRODUCAO_V1.md sem rastreamento. Esse arquivo foi preservado. Nenhuma alteração nos 15 produtos, imagens de catálogo, filtros, scripts, cabeçalho, páginas internas ou rodapé. Sem commit, push ou publicação.

## Validação local

Inspeção visual em Chromium 148 via Playwright. Nas seis capturas, os três produtos apareceram inteiros e a largura excedente do documento foi 0 px. A coluna de contraste mostra o menor valor estimado entre chamada superior, título, descrição e link Conhecer marcas. Medição pela luminância sRGB da cor computada sobre o pixel mais claro da área de cada linha, com o texto ocultado temporariamente no navegador.

| Resolução | Enquadramento | Contraste mínimo |
|---|---|---:|
| 360 × 800 | Foto separada, ações lado a lado | 10,53:1 |
| 390 × 844 | Foto separada, faixa em três colunas | 10,53:1 |
| 768 × 1024 | Texto sobre a foto, faixa com título acima | 8,38:1 |
| 1024 × 768 | Composição horizontal, faixa em uma linha | 11,16:1 |
| 1440 × 900 | Foto ampla e faixa visível | 11,18:1 |
| 1920 × 1080 | Imagem em largura total, conteúdo centralizado | 11,16:1 |

- node --test tests/*.test.cjs passou nos quatro testes, sem falhas ou exclusões. git diff --check sem apontamentos.
- Os 15 links examinados no menu principal, conteúdo e rodapé responderam HTTP 200. Cada marca retornou cinco produtos e as quatro fichas de destaque abriram. Menu móvel abriu e fechou por Escape em 360 e 390 px.
- Durante a navegação automatizada rápida, o servidor local registrou uma conexão interrompida sem falha nas verificações de destino. Servidor encerrado.

## Pendências

Os nomes Biozenthi, Herbia e dōTERRA usam texto porque não foram encontrados logotipos oficiais avulsos. Antes da publicação, validar a fotografia e os rótulos com Carol. O PNG pesa cerca de 1,98 MB. Avaliar versões menores para redes móveis e conferir a qualidade em aparelhos físicos. Os testes desta etapa foram locais, em navegador de desktop com dimensões simuladas.
