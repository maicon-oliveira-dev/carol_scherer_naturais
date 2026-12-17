# Etapa 03.1 — Cenário CSS do Piugene Sérum Vitamina C 50%

17/12/2026 · `feat/catalogo-naturais-v1` · [Auditoria de referência](ETAPA_03_0_AUDITORIA_FICHAS.md)

## Escopo e arquivos

- `assets/js/app.js` — na montagem da imagem principal, somente o ID `biozenthi-piugene-serum-vitamina-c-50` recebe a classe `product-scene` e o atributo `data-marca` derivado do cadastro. A remoção anterior do bloco de destaques foi preservada.
- `pages/produto.html` — carrega `assets/css/produto.css` depois de `catalogo.css`.
- `assets/css/produto.css` — novo arquivo. A classe organiza a composição e o seletor de marca fornece a paleta. Gradientes simulam luz dourada superior esquerda sobre marfim e âmbar. Os pseudo-elementos formam a pedra clara e a sombra de contato. A posição da sombra acompanha a escala e a margem transparente inferior do recorte. O WebP original de 800 × 800 permanece intacto, sem filtros ou máscaras. Textos e controles mantêm as cores e os fundos existentes.
- `docs/ETAPA_03_1_CENARIO_CSS_PIUGENE.md` — este relatório.

## Validação visual

Inspeção das capturas da [ficha Piugene](../pages/produto.html?id=biozenthi-piugene-serum-vitamina-c-50) em Chrome 159 headless via Playwright, com arquivos locais. Medidas arredondadas em pixels CSS incluem a transparência do WebP.

| Janela | Imagem renderizada | Resultado |
|---|---|---|
| 360 × 800 | 287 × 287 | Frasco inteiro acima do título |
| 390 × 844 | 313 × 313 | Margens preservadas na coluna única |
| 768 × 1024 | 296 × 296 | Duas colunas, sem sobreposição |
| 1024 × 768 | 368 × 368 | Cenário e informações lado a lado |
| 1440 × 900 | 519 × 519 | Sombra alinhada à base, embalagem inteira |
| 1920 × 1080 | 523 × 523 | Escala limitada pelo contêiner |

Nas seis janelas, a largura do documento coincidiu com a da janela. A imagem permaneceu quadrada, sem corte ou deformação visível. O frasco se destaca do fundo e as informações ficam fora do cenário. Em celulares, é preciso rolar para acessar a consulta.

## Regressão e limites

- Em 768 × 1024, as demais 14 fichas carregaram a imagem principal com largura natural de 800 px, quatro relacionados e nenhuma ocorrência de `.product-scene`. Incluem Espuma de Limpeza Facial da Herbia e Lavender da doTERRA. O ID `inexistente` exibiu o aviso e nenhuma ficha.
- No Piugene, “Preparar consulta” abriu o diálogo com o nome do produto e Escape o fechou. Não houve envio. O WhatsApp continua sem número configurado.
- `node --test tests/*.test.cjs` — quatro testes aprovados, zero falhas ou testes ignorados. Cobertura de cadastro, filtros, referências configuradas e caminhos locais.
- A revisão visual se concentrou no Piugene. Os demais produtos passaram por verificações automatizadas. Não houve teste em aparelhos físicos, outros motores de navegador ou auditoria instrumental de contraste. Home e catálogo não passaram por comparação visual nesta etapa.

Para ampliar a cobertura, definir a paleta de cada nova marca antes de habilitar seus IDs e conferir o alinhamento da sombra com cada recorte. O retorno aos filtros e a configuração de contato permanecem como na etapa anterior.
