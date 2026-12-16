(function () {
    "use strict";

    const products = window.CAROL_PRODUCTS || [];
    const root = document.body.dataset.root || "./";
    const productUrl = id => root + "pages/produto.html?id=" + encodeURIComponent(id);
    const element = (tag, className, text) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    };

    function card(product) {
        const link = element("a", "product-card");
        link.href = productUrl(product.id);
        const media = element("div", "product-card__image");
        const image = element("img");
        image.src = root + product.imagem;
        image.alt = "";
        image.width = 800;
        image.height = 800;
        image.loading = "lazy";
        media.append(image);
        const body = element("div", "product-card__body");
        body.append(
            element("p", "product-card__brand", product.marca),
            element("h3", "", product.nome),
            element("p", "product-card__meta", product.apresentacao + " · Preço sob consulta"),
            element("span", "product-card__link", "Ver produto →")
        );
        link.append(media, body);
        return link;
    }

    function renderCards(target, list) {
        target.replaceChildren(...list.map(card));
    }

    const featured = document.querySelector("#featured-products");
    if (featured) {
        const ids = [
            "biozenthi-piugene-serum-vitamina-c-50",
            "herbia-espuma-de-limpeza-facial",
            "doterra-lavender-lavanda",
            "herbia-gel-creme-facial-triplo-acido-hialuronico"
        ];
        renderCards(featured, ids.map(id => products.find(product => product.id === id)).filter(Boolean));
    }

    const filters = document.querySelector("#catalog-filters");
    if (filters) {
        const search = document.querySelector("#filter-search");
        const brand = document.querySelector("#filter-brand");
        const category = document.querySelector("#filter-category");
        const grid = document.querySelector("#catalog-products");
        const count = document.querySelector("#result-count");
        const empty = document.querySelector("#catalog-empty");
        const categories = [...new Set(products.map(product => product.categoria))].sort((a, b) => a.localeCompare(b, "pt-BR"));
        categories.forEach(value => {
            const option = element("option", "", value);
            option.value = value;
            category.append(option);
        });
        const params = new URLSearchParams(location.search);
        search.value = params.get("q") || "";
        if ([...brand.options].some(option => option.value === params.get("marca"))) brand.value = params.get("marca");
        if (categories.includes(params.get("categoria"))) category.value = params.get("categoria");

        function render(updateUrl) {
            const list = window.CAROL_CATALOG.filterProducts(products, {
                search: search.value, brand: brand.value, category: category.value
            });
            renderCards(grid, list);
            count.textContent = list.length + (list.length === 1 ? " produto encontrado" : " produtos encontrados");
            empty.hidden = list.length > 0;
            if (updateUrl) {
                const url = new URL(location.href);
                [["q", search.value.trim()], ["marca", brand.value], ["categoria", category.value]].forEach(([key, value]) => {
                    if (value) url.searchParams.set(key, value);
                    else url.searchParams.delete(key);
                });
                try { history.replaceState(null, "", url); } catch (_) { /* file:// pode restringir a URL. */ }
            }
        }
        filters.addEventListener("submit", event => { event.preventDefault(); render(true); });
        search.addEventListener("input", () => render(true));
        brand.addEventListener("change", () => render(true));
        category.addEventListener("change", () => render(true));
        filters.addEventListener("reset", () => setTimeout(() => render(true), 0));
        render(false);
    }

    const detail = document.querySelector("#product-detail");
    if (detail) {
        const id = new URLSearchParams(location.search).get("id");
        const product = products.find(item => item.id === id);
        if (!product) {
            document.querySelector("#product-missing").hidden = false;
        } else {
            document.title = product.nome + " | Carol Scherer Naturais";
            const layout = element("div", "product-detail");
            const media = element("div", "product-detail__image");
            const image = element("img");
            image.src = root + product.imagem;
            image.alt = product.nome;
            image.width = 800;
            image.height = 800;
            media.append(image);
            const info = element("div");
            info.append(element("p", "eyebrow", product.marca), element("h1", "", product.nome));
            const facts = element("div", "product-detail__facts");
            [
                ["Apresentação", product.apresentacao],
                ["Categoria", product.categoria],
                ["Código de referência", product.codigo]
            ].forEach(([label, value]) => facts.append(element("p", "", label + " · " + value)));
            const consult = element("button", "button button--primary", "Preparar consulta");
            consult.type = "button";
            consult.addEventListener("click", () => openConsultation(product));
            const source = element("a", "text-link", "Consultar ficha de referência");
            source.href = product.fonte;
            source.target = "_blank";
            source.rel = "noopener noreferrer";
            info.append(facts, element("p", "product-card__meta", "Preço e disponibilidade sob consulta."), consult, element("p", "form-status"));
            info.append(source);
            layout.append(media, info);
            detail.append(layout);
            const related = products.filter(item => item.marcaSlug === product.marcaSlug && item.id !== product.id);
            if (related.length) {
                document.querySelector("#related-products").hidden = false;
                renderCards(document.querySelector("#related-grid"), related);
            }
        }
    }

    const dialog = document.querySelector("#consulta-dialog");
    const message = document.querySelector("#consulta-message");
    const status = document.querySelector("#consulta-status");
    const whatsapp = document.querySelector("#whatsapp-consulta");
    const number = String(window.CAROL_CONFIG?.whatsapp || "").replace(/\D/g, "");
    function updateWhatsapp() {
        if (!/^\d{10,15}$/.test(number)) {
            whatsapp.hidden = true;
            whatsapp.removeAttribute("href");
            return;
        }
        whatsapp.href = "https://wa.me/" + number + "?text=" + encodeURIComponent(message.value);
        whatsapp.hidden = false;
    }
    function openConsultation(product) {
        message.value = "Olá, Carol! Gostaria de consultar o preço e a disponibilidade de " + product.nome + " (" + product.apresentacao + ").";
        status.textContent = "";
        updateWhatsapp();
        dialog.showModal();
    }
    message.addEventListener("input", updateWhatsapp);
    document.querySelector("#copy-consulta").addEventListener("click", async () => {
        try {
            if (!navigator.clipboard?.writeText) throw new Error("Clipboard indisponível");
            await navigator.clipboard.writeText(message.value);
            status.textContent = "Mensagem copiada.";
        } catch (_) {
            message.focus();
            message.select();
            const copied = document.execCommand("copy");
            status.textContent = copied ? "Mensagem copiada." : "Mensagem selecionada. Use Ctrl+C ou a opção Copiar.";
        }
    });
})();
