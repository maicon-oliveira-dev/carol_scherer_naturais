# Etapa 03.2 — Ficha editorial do Piugene

17/12/2026 · `feat/catalogo-naturais-v1` · [Auditoria](ETAPA_03_0_AUDITORIA_FICHAS.md) · [Cenário aprovado](ETAPA_03_1_CENARIO_CSS_PIUGENE.md)

## Implementação

O piloto é exclusivo de `biozenthi-piugene-serum-vitamina-c-50`. O cenário âmbar e o recorte transparente da etapa 03.1 foram mantidos. A abertura apresenta Biozenthi e a linha Piugene, extraída da primeira palavra do nome cadastrado, seguida do título, volume, resumo, consulta e aviso de preço. Essa separação do nome é específica deste produto.

- `pages/produto.html` identifica o link de retorno e contém o modelo das três abas, inserido apenas no piloto.
- `assets/js/app.js` monta a abertura, o crédito da fonte, a navegação das abas e os três primeiros relacionados da mesma marca na ordem do cadastro, excluindo o próprio produto. As outras fichas mantêm os quatro relacionados e a apresentação anterior.
- `assets/css/produto.css` acrescenta a composição editorial, os detalhes âmbar e a grade compacta. A fotografia precede o texto em celulares. A partir de 48rem a abertura usa duas colunas.
- `docs/etapa-03-2/` reúne seis capturas de página inteira. Os nomes indicam as dimensões da janela em pixels CSS.

A mudança funcional compartilhada é o transporte de `q`, `marca` e `categoria` nos links do catálogo e dos relacionados. A marca e a categoria passam por validação no cadastro. O retorno usa destino local fixo e parâmetros codificados, sem aceitar um endereço externo. Em acesso direto sem filtros, volta ao catálogo completo. A Home, o HTML do catálogo, o algoritmo de busca, as imagens, o cadastro e a configuração de contato permanecem intactos.

## Origem do conteúdo

Consulta em 17/12/2026 à [página oficial da Biozenthi para o Piugene Sérum Vitamina C 50%](https://biozenthi.com.br/produtos/piugene-serum-vitamina-c-50-nanoencapsulada-30ml/). SKU 1655 e apresentação de 30 ml coincidem com o cadastro. A ficha local remete à fonte após as abas.

| Trecho local | Base conferida na página da fabricante |
|---|---|
| Resumo | Título e descrição sobre nanoencapsulação, luminosidade e hidratação |
| Sobre | Alegações da fabricante sobre ação antioxidante e uniformidade do tom, além da lista de ingredientes |
| Características | Declarações sobre tipos de pele, formulação vegana e componentes ausentes |
| Como usar | Modo de usar, incluindo aplicação, sequência, frequência e proteção solar |

As informações foram parafraseadas. A concentração segue a denominação comercial da marca. Não houve ensaio independente, conferência do rótulo físico ou inclusão de orientações adicionais.

## Verificação visual

Chrome 159 em modo headless, Playwright e servidor HTTP local. Nas seis janelas a fotografia ficou inteira, o botão de consulta apareceu na primeira tela e nenhuma das três abas provocou rolagem horizontal.

| Captura | Cenário em px, arredondado | Disposição |
|---|---|---|
| [360 × 800](etapa-03-2/360x800.png) | 328 × 328 | Vertical |
| [390 × 844](etapa-03-2/390x844.png) | 358 × 358 | Vertical |
| [768 × 1024](etapa-03-2/768x1024.png) | 334 × 334 | Duas colunas |
| [1024 × 768](etapa-03-2/1024x768.png) | 445 × 445 | Duas colunas |
| [1440 × 900](etapa-03-2/1440x900.png) | 572 × 572 | Duas colunas |
| [1920 × 1080](etapa-03-2/1920x1080.png) | 568 × 568 | Duas colunas |

## Testes e pendências

- `node --test tests/*.test.cjs` passou nos quatro testes existentes, sem falhas ou omissões. `git diff --check` passou.
- Playwright verificou clique nas três abas em cada largura. As setas horizontais alternaram com retorno circular. Home e End selecionaram os extremos. O foco acompanhou a seleção e Tab alcançou o painel visível.
- Enter abriu a consulta com 30 ml na mensagem. A edição e a cópia foram verificadas por leitura da área de transferência do navegador. Escape fechou o diálogo e devolveu o foco ao botão. O WhatsApp permaneceu oculto com número vazio. Nenhuma mensagem foi enviada.
- Os três links apontaram para Onface, Condicionador com Óleo de Coco e Piugene Desodorante. O percurso catálogo → piloto → primeiro relacionado → catálogo restaurou “Sérum”, Biozenthi e Cuidados faciais. O acesso direto retornou sem filtros. Um ID inexistente com filtros inválidos e parâmetro de redirecionamento exibiu o aviso e manteve o retorno local.
- Todas as outras 14 fichas exibiram os dados anteriores e quatro relacionados, sem a classe editorial. Nenhum erro de execução foi registrado pelo navegador durante o roteiro.
- A validação foi feita em janelas simuladas. Permanecem sem teste aparelhos físicos, outros navegadores, leitores de tela e WhatsApp configurado. O contato depende de confirmação de Carol.
