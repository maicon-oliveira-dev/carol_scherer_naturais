const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const context = { window: {} };
for (const file of ["produtos.js", "fichas.js"]) {
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../assets/js", file), "utf8"), context);
}
const { CAROL_PRODUCTS: products, CAROL_FICHAS: notes } = context.window;

test("cada produto possui uma ficha editorial completa, sem IDs órfãos", () => {
    assert.deepEqual(Object.keys(notes).sort(), Array.from(products, p => p.id).sort());
    for (const product of products) {
        const entry = notes[product.id];
        for (const field of ["resumo", "sobre", "caracteristicas", "uso"]) {
            assert.ok(entry[field]?.trim(), product.id + " / " + field);
        }
        if (entry.linha) assert.ok(product.nome.startsWith(entry.linha + " "), product.id);
        const url = new URL(entry.fonte || product.fonte);
        assert.equal(url.protocol, "https:");
        assert.equal(url.hostname, {
            biozenthi: "biozenthi.com.br", herbia: "www.herbia.com.br", doterra: "media.doterra.com"
        }[product.marcaSlug]);
    }
});
