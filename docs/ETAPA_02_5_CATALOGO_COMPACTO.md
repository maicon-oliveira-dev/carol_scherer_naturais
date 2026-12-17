# Etapa 02.5 — Catálogo compacto premium

16/12/2026 · feat/catalogo-naturais-v1

## Alterações

- index.html mantém a seção única de destaques e acrescenta Anterior, Próximo e o indicador de página anunciado por role=status.
- assets/css/home.css reduz os títulos para 22–28 px, textos para 14–16 px, padding para 16–24 px e área de imagem para 144–190 px. As fotos mantêm as proporções. Fundos marfim e sálvia alternam entre os cards. A transição de opacidade dura 220 ms e respeita a preferência global de movimento reduzido.
- assets/js/destaques.js calcula o total de páginas a partir dos produtos encontrados e da largura. A partir de 64rem há dois cards por página. Abaixo desse limite há um. A foto fica acima do texto abaixo de 34rem. Não há avanço automático.

A seleção mantém Sérum Piugene, Espuma Herbia, Lavender e Gel Creme Herbia, nessa ordem. Cada card preserva sua própria aba. A grade reserva a altura do maior conteúdo, inclusive em abas inativas. Isso deixa algum espaço livre nos textos curtos, mas mantém os controles estáveis sem fixar a altura do card. Cards e painéis inativos ficam invisíveis e fora da navegação por teclado com inert.

## Validação

Revisão visual e funcional no Chromium 148 via Playwright em servidor local. As três abas couberam em uma linha. Sem rolagem horizontal ou cortes visíveis das embalagens.

| Resolução | Cards por página | Páginas | Foto |
|---|---:|---:|---|
| 360 × 800 | 1 | 4 | Acima |
| 390 × 844 | 1 | 4 | Acima |
| 768 × 1024 | 1 | 4 | À esquerda |
| 1024 × 768 | 2 | 2 | À esquerda |
| 1440 × 900 | 2 | 2 | À esquerda |
| 1920 × 1080 | 2 | 2 | À esquerda |

- Percurso de ida e volta e tentativas além dos limites nas seis resoluções. Os botões usam aria-disabled e ignoram ações indisponíveis. A rolagem vertical e a posição dos controles permaneceram constantes durante a paginação.
- Cliques nas 12 abas. Setas, Home, End e Tab testados nos quatro produtos. O foco passa da aba para o painel ativo e para Conhecer produto. A transição foi ajustada para disponibilizar o painel imediatamente ao teclado.
- Redimensionamento de 1024 para 390, 1440, 768 e novamente 1024 px com foco no quarto produto. O mesmo link permaneceu em foco e visível. As escolhas de abas persistiram ao voltar à página anterior.
- Ver catálogo completo abriu os 15 itens. node --check assets/js/destaques.js e git diff --check sem erros. node --test tests/*.test.cjs retornou 4 aprovados e 0 reprovados. Os testes de interface foram separados da suíte existente.

## Preservação e limites

Git conferido antes da edição. Alterações locais anteriores preservadas, inclusive hero, faixa de marcas, fotos e documentos. Cadastro, filtros, fichas e textos editoriais não foram modificados. Servidores locais encerrados. Sem commit, push ou publicação.

Validação restrita ao Chromium com dimensões simuladas. Permanecem pendentes os testes em dispositivos físicos e com leitor de tela.
