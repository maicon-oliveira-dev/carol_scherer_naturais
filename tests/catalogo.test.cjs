const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
const catalog = require("../assets/js/catalogo-core.js");
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "assets/js/produtos.js"), "utf8"), context);
const products = context.window.CAROL_PRODUCTS;

test("cadastro inicial tem 15 identificadores e códigos únicos", () => {
    assert.equal(products.length, 15);
    assert.equal(new Set(products.map(p => p.id)).size, 15);
    assert.equal(new Set(products.map(p => p.codigo)).size, 15);
});

test("busca ignora acentos e combina marca e categoria", () => {
    assert.equal(catalog.filterProducts(products, { search: "geranio" }).length, 1);
    assert.equal(catalog.filterProducts(products, { brand: "herbia" }).length, 5);
    assert.equal(catalog.filterProducts(products, { brand: "doterra", search: "60203419" }).length, 1);
    assert.equal(catalog.filterProducts(products, { brand: "doterra", category: "Cuidados faciais" }).length, 0);
});

test("busca encontra os códigos esperados mesmo com espaços, caixa e acentos diferentes", () => {
    const cases = [
        ["Piugene", ["1655", "1714"]], ["  VITAMINA   C ", ["1655"]], ["1655", ["1655"]],
        ["Espuma", ["HER3054"]], ["Limpeza\t facial", ["HER3054"]],
        ["Lavanda", ["HER3050", "60203327"]], ["hialuronico", ["HER2516"]],
        ["Hialurônico", ["HER2516"]], ["doterra", ["60203327", "60203419", "60203323", "60203605", "60203421"]],
        ["PROTECAO SOLAR", ["1688"]], ["xyz-inexistente", []]
    ];
    for (const [search, codes] of cases) {
        assert.deepEqual(Array.from(catalog.filterProducts(products, { search }), p => p.codigo), codes, search);
    }
    assert.equal(catalog.filterProducts(products, { search: "  \t " }).length, 15);
});

test("nome completo e código recuperam o produto com os filtros combinados", () => {
    for (const product of products) {
        for (const search of [product.nome, product.codigo.toLowerCase()]) {
            const result = catalog.filterProducts(products, {
                search, brand: product.marcaSlug, category: product.categoria
            });
            assert.deepEqual(Array.from(result), [product]);
        }
    }
});

test("a URL recupera os valores reais do cadastro e descarta opções inválidas", () => {
    const read = query => catalog.readFilters(products, new URLSearchParams(query));
    assert.deepEqual(read("marca=DOTERRA&categoria=oleos++essenciais&q=+Limao++siciliano+"),
        { search: "Limao siciliano", brand: "doterra", category: "Óleos essenciais" });
    assert.deepEqual(read("marca=outra&categoria=invalid&q=++"), { search: "", brand: "", category: "" });
    for (const p of products) {
        const params = new URLSearchParams({ q: p.nome, marca: p.marcaSlug, categoria: p.categoria });
        assert.deepEqual(read(params), { search: p.nome, brand: p.marcaSlug, category: p.categoria });
    }
});

test("todas as imagens WebP e fichas de referência estão configuradas", () => {
    for (const product of products) {
        const image = fs.readFileSync(path.join(root, product.imagem));
        assert.equal(image.toString("ascii", 0, 4), "RIFF");
        assert.equal(image.toString("ascii", 8, 12), "WEBP");
        assert.match(product.fonte, /^https:\/\//);
    }
});

test("links locais e scripts das páginas existem", () => {
    for (const file of ["index.html", "pages/marcas.html", "pages/catalogo.html", "pages/produto.html"]) {
        const html = fs.readFileSync(path.join(root, file), "utf8");
        for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
            const url = match[1].split(/[?#]/)[0];
            if (!url || /^(https?:|mailto:|data:)/.test(url)) continue;
            assert.ok(fs.existsSync(path.resolve(root, path.dirname(file), url)), file + " → " + url);
        }
    }
});
