(function (root, factory) {
    "use strict";
    const catalog = factory();
    if (typeof module === "object" && module.exports) module.exports = catalog;
    else root.CAROL_CATALOG = catalog;
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
    "use strict";

    function cleanSearch(value) {
        return String(value ?? "").trim().replace(/\s+/g, " ");
    }

    function normalize(value) {
        return cleanSearch(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    }

    function readFilters(products, params) {
        const brand = normalize(params.get("marca"));
        const category = normalize(params.get("categoria"));
        return {
            search: cleanSearch(params.get("q")),
            brand: products.find(p => normalize(p.marcaSlug) === brand)?.marcaSlug || "",
            category: products.find(p => normalize(p.categoria) === category)?.categoria || ""
        };
    }

    function filterProducts(products, filters = {}) {
        const query = normalize(filters.search);
        return products.filter(product => {
            const text = normalize([product.nome, product.marca, product.codigo, product.categoria].join(" "));
            return (!query || text.includes(query)) &&
                (!filters.brand || product.marcaSlug === filters.brand) &&
                (!filters.category || product.categoria === filters.category);
        });
    }

    return { cleanSearch, normalize, readFilters, filterProducts };
});
