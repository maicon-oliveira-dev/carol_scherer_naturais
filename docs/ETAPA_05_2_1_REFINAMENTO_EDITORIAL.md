# Etapa 05.2.1 — Refinamento da experiência editorial

17/12/2026 · `feat/catalogo-naturais-v1` · HEAD inicial `1223c0e` · [Etapa anterior e fontes](ETAPA_05_2_EXPANSAO_EDITORIAL.md)

## Resultado

A seção **Outros cuidados da rotina** exclui o ID da ficha aberta antes de criar a lista. A numeração indica somente os complementos visíveis. A ordem da curadoria e a cor de cada cuidado foram preservadas. A ressalva sobre a compatibilidade conjunta permanece na introdução.

| Ficha aberta | 01 | 02 | 03 |
|---|---|---|---|
| Espuma Herbia | Sérum | Hidratação | Proteção |
| Piugene Sérum | Limpeza | Hidratação | Proteção |
| Gel Creme Herbia | Limpeza | Sérum | Proteção |
| Onface | Limpeza | Sérum | Hidratação |

As demais 11 fichas tinham apenas o próprio produto no guia. Agora passam diretamente das abas para “Continue explorando”. As orientações e precauções dos guias foram reunidas em “Como usar”, inclusive os cuidados de conservação e o aviso específico do Lemon. Não foram criadas novas associações entre produtos.

## Alterações

- `assets/js/rotinas.js` resolve os complementos por ID. Sem grupo aplicável ou com cadastro complementar incompleto, devolve uma lista vazia.
- `assets/js/fichas.js` incorpora os textos individuais de uso e cuidados da etapa 05.2 em dois parágrafos por ficha sem complementos.
- `assets/js/app.js` monta a seção somente se houver itens. Cada item recebe um número e um link com os filtros de origem. O produto atual e os complementos ficam fora dos relacionados.
- `pages/produto.html` traz o título e a introdução revistos. `assets/css/rotinas.css` remove os estilos do marcador e dos guias individuais, reduz o espaço acima da lista e ajusta a distância entre os passos. A alternância acompanha a ordem visível, com fotos à esquerda, à direita e à esquerda a partir de 768 px. No celular, cada item permanece em uma coluna.
- `tests/rotinas.test.cjs` cobre as ordens, cores, imagens distintas, ausência de autorreferência, orientações individuais e dados incompletos.

A abertura principal, os arquivos das imagens e as páginas de Home, Marcas e Catálogo foram preservados. O Git foi conferido antes e depois das alterações. Nenhum commit, push ou publicação.

## Validação

- Antes das alterações, nove testes da etapa 05.2 passaram. Após atualizar as expectativas da rotina, `node --test tests/*.test.cjs` passou nos nove testes, sem falhas ou omissões. `git diff --check` passou.
- Em Chrome 159 headless com Playwright e servidor local, as 15 fichas foram testadas em seis janelas. **90 de 90 combinações aprovadas**. O roteiro verificou ausência do marcador antigo, seção presente apenas nas quatro fichas faciais, números 01–03, destinos, ordem, alternância e imagens distintas em todo o conteúdo principal. Os complementos mantiveram a proporção 4:3, os recortes dentro da área visual e links com altura mínima de 44 px. Nenhuma rolagem horizontal ou erro de console observado.
- Nas 90 combinações, foram verificados foco por teclado, acesso a “Como usar”, navegação até os relacionados, abertura da consulta, edição, cópia simulada e fechamento com Escape. O retorno recuperou busca por código, marca e categoria e mostrou o produto esperado.
- Em 390 px, foram percorridos os 12 links direcionais entre fichas faciais, com retorno aos filtros. O primeiro relacionado de cada uma das 15 fichas foi aberto. Os demais destinos foram verificados pelos URLs. O ID inexistente permaneceu sem seção.

## Capturas

Os painéis seguem a ordem do cadastro, três fichas por linha. Mostram a seção complementar nas quatro fichas faciais e a área de relacionados nas outras onze.

| Celular | Tablet e desktop | Telas largas |
|---|---|---|
| [360 × 800](etapa-05-2-1/360x800.jpg) | [768 × 1024](etapa-05-2-1/768x1024.jpg) | [1440 × 900](etapa-05-2-1/1440x900.jpg) |
| [390 × 844](etapa-05-2-1/390x844.jpg) | [1024 × 768](etapa-05-2-1/1024x768.jpg) | [1920 × 1080](etapa-05-2-1/1920x1080.jpg) |

| Página inteira | Celular | Desktop |
|---|---|---|
| Espuma | [390 px](etapa-05-2-1/HER3054-390.jpg) | [1440 px](etapa-05-2-1/HER3054-1440.jpg) |
| Piugene | [390 px](etapa-05-2-1/1655-390.jpg) | [1440 px](etapa-05-2-1/1655-1440.jpg) |
| Gel Creme | [390 px](etapa-05-2-1/HER2516-390.jpg) | [1440 px](etapa-05-2-1/HER2516-1440.jpg) |
| Onface | [390 px](etapa-05-2-1/1688-390.jpg) | [1440 px](etapa-05-2-1/1688-1440.jpg) |
| Lemon, sem seção complementar | [390 px](etapa-05-2-1/60203419-390.jpg) | [1440 px](etapa-05-2-1/60203419-1440.jpg) |

As verificações das 90 combinações foram automatizadas. A revisão visual manual incluiu o painel de 390 px e as capturas integrais do Piugene em 390 e 1440 px. Não foram testados aparelhos físicos, outros motores de navegador, leitor de tela, cópia real ou envio por WhatsApp.
