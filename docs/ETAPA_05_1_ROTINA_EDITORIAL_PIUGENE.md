# Etapa 05.1 — Rotina editorial do Piugene

17/12/2026 · `feat/catalogo-naturais-v1` · [Ficha piloto](../pages/produto.html?id=biozenthi-piugene-serum-vitamina-c-50) · [Auditoria de referência](ETAPA_05_0_AUDITORIA_RITUAIS.md)

## Resultado

“Como incluir na rotina” aparece após as abas e o crédito da fonte, antes de “Continue explorando”. A seção identifica a seleção como sugestão editorial diurna e orienta seguir os rótulos individuais. Os textos resumem os modos de uso das páginas oficiais, consultadas novamente nesta etapa.

| Passo | Produto e fonte | Cenário | Ação |
|---|---|---|---|
| 01 · Limpeza | [Espuma de Limpeza Facial Herbia](https://www.herbia.com.br/espuma-de-limpeza-facial) | Verde-sálvia | Conhecer produto |
| 02 · Sérum | [Piugene Sérum Vitamina C 50%](https://biozenthi.com.br/produtos/piugene-serum-vitamina-c-50-nanoencapsulada-30ml/) | Âmbar | Produto desta ficha |
| 03 · Hidratação | [Gel Creme Facial Triplo Ácido Hialurônico Herbia](https://www.herbia.com.br/face-e-corpo/skincare/gel-creme-facial-triplo-acido-hialuronico) | Creme rosado | Conhecer produto |
| 04 · Proteção | [Onface Protetor Solar Facial FPS 65](https://biozenthi.com.br/produtos/onface-protetor-solar-facial-fps-65-uva-pf-23-50g/) | Areia dourada | Conhecer produto |

A Biozenthi situa o sérum antes de cremes e protetores. A Herbia menciona outro sérum na página da espuma. A ordem entre o gel e o Onface e a compatibilidade do conjunto permanecem sem confirmação específica. A seleção não atribui às marcas uma recomendação conjunta.

## Arquivos e integração

- `pages/produto.html` carrega os recursos da rotina e contém um template inerte com título, introdução e lista ordenada.
- `assets/js/rotinas.js` associa a sequência exclusivamente ao ID do piloto. Cada passo consulta o produto pelo ID para recuperar nome, marca, apresentação e imagem. Se faltar um registro ou caminho de imagem, a sequência inteira é omitida.
- `assets/js/app.js` monta a seção, usa `productUrl()` para preservar os filtros e marca o passo atual com `aria-current="step"`, sem link para a própria ficha. A lista de relacionados exclui apenas os produtos da rotina efetivamente inserida. No piloto, aparecem 1012, 1714 e 789. O Onface fica apenas no passo 04.
- `assets/css/rotinas.css` isola os estilos, usa uma área 4:3 por passo e aplica luz e sombra por CSS. A partir de 48rem as imagens alternam entre esquerda e direita. A ordem da lista permanece a mesma. Os quatro WebP originais foram reutilizados.
- `tests/rotinas.test.cjs` acrescenta dois testes de exclusividade, sequência, unicidade e dados incompletos.

## Capturas e validação

Capturas de página inteira em Chrome headless, Playwright e servidor HTTP local. Larguras dos cenários arredondadas em pixels CSS.

| Janela | Largura por passo | Disposição |
|---|---:|---|
| [360 × 800](etapa-05-1/360x800.jpg) | 230 | Vertical |
| [390 × 844](etapa-05-1/390x844.jpg) | 250 | Vertical |
| [768 × 1024](etapa-05-1/768x1024.jpg) | 288 | Alternada |
| [1024 × 768](etapa-05-1/1024x768.jpg) | 338 | Alternada |
| [1440 × 900](etapa-05-1/1440x900.jpg) | 384 | Alternada |
| [1920 × 1080](etapa-05-1/1920x1080.jpg) | 384 | Alternada |

- Nas seis janelas, os quatro recortes carregaram na ordem prevista, inteiros e proporcionais. As quatro áreas tiveram largura uniforme por janela. Não houve rolagem horizontal. As capturas foram conferidas visualmente.
- Tab levou o foco visível da fonte aos três links e depois ao primeiro relacionado. Cada link da rotina tem pelo menos 44 px de altura. O passo 02 ficou fora da sequência de links.
- Em 390 px, Enter abriu cada um dos três destinos. “Voltar ao catálogo” restaurou “Sérum”, Biozenthi e Cuidados faciais inclusive após a troca de marca. A navegação por seta alcançou “Como usar”.
- A consulta abriu com o nome do Piugene. A mensagem editada foi entregue a uma simulação da área de transferência. Escape devolveu o foco ao botão. O WhatsApp ficou oculto com a configuração vazia. Não houve envio.
- As outras 14 fichas permaneceram sem rotina e com os três relacionados esperados na ordem anterior. ID inexistente exibiu o aviso. Sem o conteúdo de rotinas.js, o Piugene manteve o Onface entre os relacionados.
- `node --test tests/*.test.cjs` executou os cinco testes anteriores e os dois novos. Sete passaram, zero falhas ou omissões. `git diff --check` passou.

## Pendências e integridade

O roteiro de navegador foi temporário e usou movimento reduzido. Não foram verificados aparelhos físicos, outros motores, leitores de tela, a área de transferência real ou WhatsApp configurado. A conferência editorial foi feita nas páginas públicas, sem inspeção dos rótulos físicos. A validação das demais fichas cobriu a ausência da seção e os destinos dos relacionados, sem comparação visual integral.

As alterações locais anteriores foram mantidas. Não houve edição da Home, Marcas, Catálogo, cadastro ou imagens, nem commit, push ou publicação.
