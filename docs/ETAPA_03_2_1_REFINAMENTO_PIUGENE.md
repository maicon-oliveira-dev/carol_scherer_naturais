# Etapa 03.2.1 — Refinamento editorial do Piugene

17/12/2026 · `feat/catalogo-naturais-v1` · [Comparar com a etapa 03.2](ETAPA_03_2_FICHA_MODELO_PIUGENE.md)

## Alterações

- Em `assets/js/app.js`, apenas o piloto recebeu um bloco de marca e título antes da imagem. No celular, o link de retorno precede esse bloco. Depois da fotografia vêm descrição, volume, consulta, preço sob consulta e abas.
- Em `assets/css/produto.css`, o título mantém a fonte editorial com escala fluida de 28 a 34 px no celular e 36 a 48 px a partir de 768 px. A descrição e o texto das abas variam de 16 a 17 px. O botão recebeu espaçamento e sombra discretos.
- A fotografia centralizada no celular passa para a esquerda em duas colunas. Uma máscara radial suaviza o encontro do âmbar com o marfim. O frasco sobe 2,5% da altura da imagem e a sombra fica na pedra. O efeito é estático. O WebP original permanece intacto.

## Capturas e medidas

Chrome headless via Playwright em servidor HTTP local. As capturas são de página inteira. As medidas estão em pixels CSS, com o lado do cenário arredondado.

| Janela | H1 | Descrição | Cenário quadrado |
|---|---:|---:|---:|
| [360 × 800](etapa-03-2-1/360x800.png) | 28,8 | 16 | 245 |
| [390 × 844](etapa-03-2-1/390x844.png) | 31,2 | 16 | 265 |
| [768 × 1024](etapa-03-2-1/768x1024.png) | 36 | 16 | 364 |
| [1024 × 768](etapa-03-2-1/1024x768.png) | 40,96 | 16 | 460 |
| [1440 × 900](etapa-03-2-1/1440x900.png) | 48 | 17 | 460 |
| [1920 × 1080](etapa-03-2-1/1920x1080.png) | 48 | 17 | 460 |

Em 768 px, a coluna da imagem fica em 364 px para acomodar o texto ao lado. Nas duas janelas de celular, o botão e a faixa de abas aparecem na primeira tela. A revisão visual das seis capturas mostrou o frasco inteiro. Nenhuma aba gerou rolagem horizontal.

## Testes e limites

- `node --test tests/*.test.cjs` passou nos quatro testes existentes. `git diff --check` não apontou problemas.
- O roteiro no navegador passou pelos cliques nas três abas nas seis larguras, setas, Home, End e foco no painel com Tab. Enter abriu a consulta, a mensagem aceitou edição e Escape devolveu o foco ao botão.
- Foram conferidos os três destinos dos relacionados, o retorno direto e a restauração de busca, marca e categoria após abrir um relacionado. As outras 14 fichas mantiveram os dados básicos e quatro relacionados, sem a classe do piloto. O ID inexistente exibiu o aviso esperado.
- Sem mudanças na Home, no catálogo, no cadastro ou nas capturas anteriores. O estado local foi conferido e preservado. Não houve teste em dispositivos físicos ou outros motores de navegador. A cópia da mensagem não foi repetida nesta etapa. O WhatsApp permanece sem número configurado.
