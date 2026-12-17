const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const context = { window: {} };
for (const name of ["produtos", "fichas", "rotinas"]) {
    const file = path.join(__dirname, "../assets/js", name + ".js");
    vm.runInNewContext(fs.readFileSync(file, "utf8"), context);
}
const { CAROL_PRODUCTS: products, CAROL_ROUTINES: routines } = context.window;
const pilot = "biozenthi-piugene-serum-vitamina-c-50";

const facial = new Map([
    ["HER3054", "sage"], ["1655", "amber"], ["HER2516", "rose"], ["1688", "sand"]
]);

test("cada ficha facial exibe os três complementos na ordem e nas cores originais", () => {
    const hosts = products.filter(p => facial.has(p.codigo));
    assert.equal(hosts.length, 4);
    for (const host of hosts) {
        const steps = routines.resolve(host.id, products);
        assert.deepEqual(Array.from(steps, s => [s.product.codigo, s.tone]),
            [...facial].filter(([code]) => code !== host.codigo));
        assert.equal(new Set([host.imagem, ...steps.map(s => s.product.imagem)]).size, 4);
        assert.ok(steps.every(s => s.id !== host.id && s.product.id === s.id));
    }
    assert.deepEqual(Array.from(routines.resolve(pilot, products), s => s.label),
        ["Limpeza", "Hidratação", "Proteção"]);
});

test("as onze fichas sem complementos mantêm as instruções na aba de uso", () => {
    const single = products.filter(p => !facial.has(p.codigo));
    assert.equal(single.length, 11);
    for (const product of single) {
        assert.equal(routines.resolve(product.id, products).length, 0);
        const paragraphs = context.window.CAROL_FICHAS[product.id].uso.split("\n");
        assert.equal(paragraphs.length, 2);
        assert.ok(paragraphs.every(text => text.trim()));
    }
    assert.equal(routines.resolve("desconhecido", products).length, 0);
});

test("as precauções específicas ficam em Como usar sem repetir o produto", () => {
    const oils = products.filter(p => ["Óleos essenciais", "Aromaterapia"].includes(p.categoria));
    assert.equal(oils.length, 7);
    for (const oil of oils) {
        const { uso } = context.window.CAROL_FICHAS[oil.id];
        assert.match(uso, /aromatizador elétrico/);
        assert.match(uso, oil.marcaSlug === "herbia" ? /óleo puro/ : /luz e do calor/);
        assert.equal(uso.includes("12 horas"), oil.codigo === "60203419");
    }
});

test("a rotina não aparece incompleta se faltar um recorte ou produto", () => {
    const missing = products.filter(p => p.codigo !== "1688");
    const noImage = products.map(p => p.codigo === "HER3054" ? { ...p, imagem: "" } : p);
    assert.equal(routines.resolve(pilot, missing).length, 0);
    assert.equal(routines.resolve(pilot, noImage).length, 0);
});
