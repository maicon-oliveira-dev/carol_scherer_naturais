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
