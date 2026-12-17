(function () {
    "use strict";

    const products = window.CAROL_PRODUCTS || [];
    const root = document.body.dataset.root || "./";
    const context = new URLSearchParams();
    const productUrl = id => root + "pages/produto.html?id=" + encodeURIComponent(id) +
        (context.size ? "&" + context : "");
    const element = (tag, className, text) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    };

    function renderFooter() {
        const nav = document.querySelector(".footer-links");
        if (!nav) return;
        const addLink = (name, href, icon) => {
            const link = element("a");
            link.href = href;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.setAttribute("aria-label", name + " (abre em nova aba)");
            link.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>`;
            nav.append(link);
        };
        addLink("Ver endereço no Google Maps",
            "https://www.google.com/maps/search/?api=1&query=Carol+Scherer+Cosm%C3%A9ticos%2C+Rua+Bar%C3%A3o+do+Rio+Branco%2C+148%2C+S%C3%A3o+Bento+do+Sul%2C+SC",
            '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>');
        addLink("Instagram da Carol Scherer", "https://www.instagram.com/carolscherercosmeticos/",
            '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.5" cy="6.6" r=".6"/>');
        const phone = window.CAROL_CONFIG?.whatsapp;
        if (/^\d{10,15}$/.test(phone)) {
            addLink("Conversar com a Carol no WhatsApp", "https://wa.me/" + phone,
                '<path d="M4 17.2a9.6 9.6 0 1 1 3.1 3L2.5 21.5Z"/>' +
                '<path stroke="none" fill="currentColor" d="M8.3 6.9c.4-.2 1-.1 1.2.4l1 2.3c.1.3 0 .6-.2.9l-.8.9c.8 1.5 1.8 2.4 3.4 3.1l.9-1.1c.2-.3.5-.4.9-.2l2.2 1c.4.2.5.5.4.9-.2 1.5-1.5 2.4-3 2.2-3.4-.5-7.5-4.2-7.8-7.5-.1-1.1.6-2.4 1.8-2.9Z"/>');
        }
    }

    renderFooter();

    const aboutContact = document.querySelector("#about-contact");
    if (aboutContact) {
        const url = window.CAROL_CONSULTA.whatsappUrl(
            "Olá, Carol! Conheci seu catálogo e gostaria de conversar sobre os produtos."
        );
        if (url) {
            aboutContact.href = url;
            aboutContact.hidden = false;
        }
    }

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

    const filters = document.querySelector("#catalog-filters");
    if (filters) {
        // A luz acompanha a embalagem mesmo quando os filtros mudam a ordem.
        const lightByCode = {
            "1655": "#ffcf79", "1688": "#ffe998", "1012": "#fff6d9",
            "1714": "#ffd3b0", "789": "#e4e9a5", HER3054: "#fff3d2",
            HER2516: "#d6ebce", HER1006: "#c8efdf", HER3050: "#e2d8f6",
            HER3068: "#ffdacd", "60203327": "#f6d4e8", "60203419": "#ffe47b",
            "60203323": "#c9e8fb", "60203605": "#edc197", "60203421": "#cfe6be"
        };
        function showcaseItem(product, index) {
            const ficha = window.CAROL_FICHAS[product.id];
            const item = element("article", "product-editorial showcase-item");
            item.dataset.marca = product.marcaSlug;
            const scene = element("div", "product-scene");
            if (ficha.embalagem) scene.dataset.embalagem = ficha.embalagem;
            if (lightByCode[product.codigo]) scene.style.setProperty("--scene-light", lightByCode[product.codigo]);
            const image = element("img");
            image.src = root + product.imagem;
            image.alt = "";
            image.width = image.height = 800;
            image.loading = index === 0 ? "eager" : "lazy";
            scene.append(image);
            const copy = element("div", "showcase-copy");
            const link = element("a", "showcase-link", "Conhecer produto");
            link.href = productUrl(product.id);
            link.setAttribute("aria-label", "Conhecer produto — " + product.nome);
            const arrow = element("span", "", "→");
            arrow.setAttribute("aria-hidden", "true");
            link.append(arrow);
            const heading = element("div", "showcase-heading");
            heading.append(
                element("p", "showcase-meta", product.marca + " · " + product.apresentacao),
                element("h2", "", product.nome)
            );
            copy.append(element("p", "showcase-summary", ficha.resumo), link);
            item.append(heading, scene, copy);
            return item;
        }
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
        const catalog = window.CAROL_CATALOG;
        let editing = false;

        function render(replace = false) {
            const query = catalog.cleanSearch(search.value);
            const url = new URL(location.href);
            for (const [key, value] of [["q", query], ["marca", brand.value], ["categoria", category.value]]) {
                if (value) {
                    context.set(key, value);
                    url.searchParams.set(key, value);
                } else {
                    context.delete(key);
                    url.searchParams.delete(key);
                }
            }
            const list = catalog.filterProducts(products, {
                search: query, brand: brand.value, category: category.value
            });
            grid.replaceChildren(...list.map(showcaseItem));
            count.textContent = list.length + (list.length === 1 ? " produto encontrado" : " produtos encontrados");
            empty.hidden = list.length > 0;
            if (url.href === location.href) return false;
            try {
                if (replace) history.replaceState(history.state, "", url);
                else history.pushState(null, "", url);
                return true;
            } catch (error) {
                // Alguns navegadores restringem a History API em arquivos locais.
                if (location.protocol !== "file:") throw error;
                return false;
            }
        }

        function restore() {
            const saved = catalog.readFilters(products, new URLSearchParams(location.search));
            search.value = saved.search;
            brand.value = saved.brand;
            category.value = saved.category;
            editing = false;
            render(true);
        }

        function finishSearch() {
            search.value = catalog.cleanSearch(search.value);
            editing = false;
        }

        // Uma entrada por edição, sem criar uma página para cada tecla.
        search.addEventListener("input", () => {
            if (render(editing)) editing = true;
        });
        search.addEventListener("blur", finishSearch);
        filters.addEventListener("submit", event => {
            event.preventDefault();
            finishSearch();
            render();
            if (window.matchMedia("(pointer: coarse)").matches) search.blur();
        });
        for (const select of [brand, category]) {
            select.addEventListener("change", () => {
                finishSearch();
                render();
            });
        }
        filters.addEventListener("reset", event => {
            event.preventDefault();
            search.value = brand.value = category.value = "";
            editing = false;
            render();
        });
        window.addEventListener("popstate", restore);
        window.addEventListener("pageshow", event => {
            if (event.persisted) restore();
        });
        restore();
    }

    function productNotes(product, ficha, source) {
        const notes = document.querySelector("#product-details").content.cloneNode(true).firstElementChild;
        for (const [panel, content] of [["about", ficha.sobre], ["features", ficha.caracteristicas], ["use", ficha.uso]]) {
            const target = notes.querySelector("#panel-" + panel);
            for (const paragraph of content.split("\n")) target.append(element("p", "", paragraph));
        }
        const tabs = [...notes.querySelectorAll('[role="tab"]')];
        function activate(current) {
            for (const tab of tabs) {
                const active = tab === current;
                tab.tabIndex = active ? 0 : -1;
                tab.setAttribute("aria-selected", String(active));
                notes.querySelector("#" + tab.getAttribute("aria-controls")).hidden = !active;
            }
            current.focus();
        }
        tabs.forEach((tab, i) => {
            tab.addEventListener("click", () => activate(tab));
            tab.addEventListener("keydown", event => {
                const next = {
                    ArrowLeft: (i + tabs.length - 1) % tabs.length,
                    ArrowRight: (i + 1) % tabs.length,
                    Home: 0, End: tabs.length - 1
                }[event.key];
                if (!Number.isInteger(next)) return;
                event.preventDefault();
                activate(tabs[next]);
            });
        });
        source.textContent = "Ficha oficial da " + product.marca + " ↗";
        source.setAttribute("aria-label", "Ficha oficial da " + product.marca + " (abre em nova aba)");
        const credit = element("div", "product-credit");
        credit.append(source, element("span", "", product.categoria + " · Ref. " + product.codigo));
        notes.append(credit);
        return notes;
    }

    function appendRoutine(detail, product) {
        const steps = window.CAROL_ROUTINES?.resolve(product.id, products);
        if (!steps?.length) return new Set();
        const section = document.querySelector("#care-routine-template").content.cloneNode(true);
        const list = section.querySelector("ol");
        steps.forEach((step, index) => {
            const item = element("li");
            item.dataset.tone = step.tone;
            const title = element("h3");
            const number = element("span", "routine-number", String(index + 1).padStart(2, "0"));
            number.setAttribute("aria-hidden", "true");
            title.append(number, step.label);
            const scene = element("div", "routine-scene");
            const image = element("img");
            image.alt = "";
            image.width = image.height = 800;
            image.loading = "lazy";
            image.src = root + step.product.imagem;
            scene.append(image);
            const copy = element("div", "routine-copy");
            copy.append(
                element("p", "routine-meta", step.product.marca + " · " + step.product.apresentacao),
                element("p", "routine-name", step.product.nome),
                element("p", "routine-note", step.note)
            );
            const link = element("a", "text-link", "Conhecer produto");
            link.href = productUrl(step.id);
            link.setAttribute("aria-label", "Conhecer produto — " + step.product.nome);
            copy.append(link);
            item.append(title, scene, copy);
            list.append(item);
        });
        detail.append(section);
        return new Set(steps.map(step => step.id));
    }

    const detail = document.querySelector("#product-detail");
    if (detail) {
        const params = new URLSearchParams(location.search);
        const id = params.get("id");
        const query = params.get("q")?.trim();
        if (query) context.set("q", query);
        if (products.some(p => p.marcaSlug === params.get("marca"))) context.set("marca", params.get("marca"));
        if (products.some(p => p.categoria === params.get("categoria"))) context.set("categoria", params.get("categoria"));
        if (context.size) document.querySelector("#catalog-return").href = "catalogo.html?" + context;
        const product = products.find(item => item.id === id);
        if (!product) {
            document.querySelector("#product-missing").hidden = false;
        } else {
            document.title = product.nome + " | Carol Scherer Naturais";
            const layout = element("div", "product-detail");
            const media = element("div", "product-detail__image");
            const ficha = window.CAROL_FICHAS[product.id];
            detail.parentElement.classList.add("product-editorial");
            detail.parentElement.dataset.marca = product.marcaSlug;
            media.classList.add("product-scene");
            if (ficha.embalagem) media.dataset.embalagem = ficha.embalagem;
            const image = element("img");
            image.src = root + product.imagem;
            image.alt = product.nome;
            image.width = 800;
            image.height = 800;
            media.append(image);
            const info = element("div");
            const consult = document.querySelector("#product-contact").content.cloneNode(true);
            const text = window.CAROL_CONSULTA.productMessage(product);
            setWhatsappLink(consult.querySelector("a"), text);
            consult.querySelector("button").addEventListener("click", () => openConsultation(text));
            const source = element("a", "text-link", "Consultar ficha de referência");
            source.href = ficha.fonte || product.fonte;
            source.target = "_blank";
            source.rel = "noopener noreferrer";
            const price = element("p", "product-card__meta", "Preço e disponibilidade sob consulta.");
            layout.append(media, info);
            detail.append(layout);
            const heading = element("div", "product-heading");
            const line = ficha.linha;
            heading.append(
                element("p", "eyebrow", line ? product.marca + " · " + line : product.marca),
                element("h1", "", line ? product.nome.slice(line.length).trim() : product.nome)
            );
            layout.prepend(heading);
            info.className = "product-intro";
            info.append(
                element("p", "product-summary", ficha.resumo),
                element("p", "product-volume", product.apresentacao),
                consult, price
            );
            detail.append(productNotes(product, ficha, source));
            const inRoutine = appendRoutine(detail, product);
            const related = products.filter(item =>
                item.marcaSlug === product.marcaSlug && item.id !== product.id && !inRoutine.has(item.id)
            );
            if (related.length) {
                document.querySelector("#related-products").hidden = false;
                document.querySelector("#related-products h2").textContent = "Continue explorando";
                renderCards(document.querySelector("#related-grid"), related.slice(0, 3));
            }
        }
    }

    if (!detail) return;
    const dialog = document.querySelector("#consulta-dialog");
    const message = document.querySelector("#consulta-message");
    const status = document.querySelector("#consulta-status");
    const whatsapp = document.querySelector("#whatsapp-consulta");
    function setWhatsappLink(link, text) {
        const href = window.CAROL_CONSULTA.whatsappUrl(text);
        link.hidden = !href;
        if (href) link.href = href;
        else link.removeAttribute("href");
    }
    function updateWhatsapp() {
        status.textContent = "";
        setWhatsappLink(whatsapp, message.value);
    }
    function openConsultation(text) {
        message.value = text;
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
            let copied = false;
            try { copied = document.execCommand("copy"); } catch (_) { /* A seleção permite cópia manual. */ }
            status.textContent = copied ? "Mensagem copiada." : "Mensagem selecionada. Use Ctrl+C ou a opção Copiar.";
        }
    });
})();
