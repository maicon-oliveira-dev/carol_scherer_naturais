# Etapa 02.2 — Vitrine premium de marcas

16/12/2026 · feat/catalogo-naturais-v1

## Arquivos utilizados

Origem em carol_scherer_naturais/assets/img/logos. Cópias em assets/img/logos com nomes descritivos e conteúdo idêntico aos originais, conferido por SHA-256. As cores de destaque foram amostradas nas imagens fornecidas.

| Marca | Original | Cópia | Dimensões | Cor |
|---|---|---|---|---|
| Biozenthi | 3c66735211a3b0a94d9a885630029f2f-e1720706240482.png | biozenthi.png | 659 × 352 | #0E894C |
| Herbia | Apresentacao-Herbia-Cosmeticos-Naturais-e-Organicos-1-320.webp | herbia.webp | 320 × 227 | #386531 |
| dōTERRA | 5e455b2da909e.png | doterra.png | 1198 × 628 | #7464AB |

## Alterações

- index.html mantém os três links filtrados, agora com imagem, texto alternativo da marca e chamada de ação. Todas as marcas fica junto ao título.
- assets/css/home.css organiza os cartões em uma coluna abaixo de 704 px e três a partir dessa largura. Fundo marfim, bordas de 1 px, raio de 16 px e imagens centralizadas com object-fit contain. Cada imagem tem limite de largura próprio.
- Hover e foco visível aplicam 14% da cor amostrada ao fundo claro, realçam a borda e ativam a sombra. A chamada ocupa espaço permanente e aparece em 260 ms. Em telas de toque já aparece ao carregar. A regra global de movimento reduzido permanece ativa.

O Git foi conferido antes da edição. Preservadas as alterações anteriores em index.html e home.css, a fotografia e os três relatórios locais. Hero, produtos, scripts e filtros permaneceram intactos. Sem commit, push ou publicação.

## Validação

Inspeção visual local em Chromium 148 com Playwright. Nenhum corte de logo ou excesso horizontal. Os três cartões mantiveram a mesma altura dentro de cada resolução.

| Resolução | Colunas | Altura por cartão |
|---|---:|---:|
| 360 × 800 | 1 | 190 px |
| 390 × 844 | 1 | 190 px |
| 768 × 1024 | 3 | 211 px |
| 1024 × 768 | 3 | 206 px |
| 1440 × 900 | 3 | 238 px |
| 1920 × 1080 | 3 | 238 px |

Em 1024 × 768, os três links responderam a hover e foco sem alteração de posição ou tamanho. A duração computada com movimento reduzido foi 0,01 ms. Em 360 × 800 com toque simulado, a chamada estava visível e um toque abriu cada destino em pages/catalogo.html com marca=biozenthi, marca=herbia ou marca=doterra. Cada filtro retornou cinco produtos. Todas as marcas abriu pages/marcas.html.

node --test tests/*.test.cjs passou nos quatro testes, sem falhas. git diff --check sem apontamentos. Servidores locais encerrados.

## Pendências

Confirmar com a cliente a procedência oficial e a autorização das três artes. Apenas Biozenthi tem transparência. Herbia e dōTERRA incluem cenários incorporados, preservados sem recorte. Os textos menores das imagens perdem legibilidade em miniatura. A arte dōTERRA pesa 1.301.187 bytes. Avaliar uma versão oficial mais leve antes da publicação e validar em aparelhos físicos.
