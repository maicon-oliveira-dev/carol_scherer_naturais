(function () {
    "use strict";

    // Textos resumidos das fichas indicadas em produto.fonte.
    const features = [
        {
            id: "biozenthi-piugene-serum-vitamina-c-50",
            editorial: {
                src: "assets/home/piugene_serum_composicao_v1.png",
                variant: "piugene",
                scene: " sobre pedra natural, ao lado de uma romã.",
                width: 1536,
                height: 1024
            },
            summary: "Sérum facial com vitamina C nanoencapsulada.",
            about: "A linha Piugene propõe este sérum para quem busca luminosidade e um tom de pele mais uniforme.",
            details: "A fórmula vegana combina vitamina C, glicerina e óleo de semente de romã. A Biozenthi indica o sérum para todos os tipos de pele.",
            use: "Com o rosto limpo e seco, pingue algumas gotas nos dedos sem tocar na cânula. Massageie o rosto delicadamente antes de aplicar creme, protetor solar ou maquiagem."
        },
        {
            id: "herbia-espuma-de-limpeza-facial",
            editorial: {
                src: "assets/home/herbia_espuma_limpeza_facial_home_produto.png",
                variant: "herbia",
                scene: " Herbia sobre pedra natural, com ramos de lavanda à esquerda.",
                width: 1536,
                height: 1024
            },
            summary: "Espuma de limpeza com óleos essenciais e extratos vegetais.",
            about: "A espuma remove as impurezas do rosto e prepara a pele para os próximos cuidados, de manhã ou à noite.",
            details: "A fórmula é vegana, não oleosa e contém óleo essencial de lavandin. A Herbia indica a espuma para todos os tipos de pele.",
            use: "Espalhe a espuma no rosto seco. Massageie até formar uma película, aguarde cerca de um minuto e enxágue com água."
        },
        {
            id: "doterra-lavender-lavanda",
            editorial: {
                src: "assets/home/doterra_lavender_lavanda_home_produto.png",
                variant: "doterra",
                scene: " dōTERRA sobre travertino, com ramos de lavanda à direita.",
                width: 1536,
                height: 1024
            },
            summary: "Óleo essencial de lavanda com aroma floral, leve e fresco.",
            about: "A dōTERRA obtém o óleo das flores e folhas da lavanda por destilação a vapor.",
            details: "Entre os principais componentes aromáticos estão o linalol, o acetato de linalila e o ocimeno.",
            use: "Para perfumar o ambiente, a dōTERRA recomenda 3 a 4 gotas em aromatizador elétrico. Uso externo. Mantenha fora do alcance de crianças e consulte as precauções do rótulo."
        },
        {
            id: "herbia-gel-creme-facial-triplo-acido-hialuronico",
            editorial: {
                src: "assets/home/herbia_gel_creme_facial_triplo_acido_hialuronico_home_produto.png",
                variant: "gel-herbia",
                scene: " Herbia sobre pedra natural, com uma flor rosa à esquerda.",
                width: 1536,
                height: 1024
            },
            summary: "Gel creme de hidratação facial para o dia ou a noite.",
            about: "Na rotina proposta pela Herbia, o gel creme finaliza os cuidados com o rosto. A marca o indica para todos os tipos de pele.",
            details: "A fórmula vegana reúne triplo ácido hialurônico, gerânio, tara, rosa mosqueta e oliva.",
            use: "Após o tratamento facial, espalhe o gel creme do centro do rosto para as laterais. Massageie e deixe a pele absorver o produto."
        }
    ];

    function node(tag, className, text) {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (text) el.textContent = text;
        return el;
    }

    function addTabs(parent, feature, titleId) {
        const entries = [["about", "Sobre"], ["details", "Características"], ["use", "Como usar"]]
            .filter(([key]) => feature[key]?.trim());
        if (!entries.length) return;

        const list = node("div", "story__tabs");
        list.setAttribute("role", "tablist");
        list.setAttribute("aria-labelledby", titleId);
        parent.append(list);

        function select(index, focus = true) {
            tabs.forEach(({ button, panel }, i) => {
                button.setAttribute("aria-selected", String(i === index));
                button.tabIndex = i === index ? 0 : -1;
                panel.hidden = i !== index;
            });
            if (focus) tabs[index].button.focus();
        }

        const tabs = entries.map(([key, label], index) => {
            const button = node("button", "", label);
            const panel = node("p", "story__panel", feature[key]);
            button.type = "button";
            button.id = titleId + "-" + key;
            panel.id = button.id + "-panel";
            panel.tabIndex = 0;
            button.setAttribute("role", "tab");
            button.setAttribute("aria-controls", panel.id);
            panel.setAttribute("role", "tabpanel");
            panel.setAttribute("aria-labelledby", button.id);
            button.addEventListener("click", () => select(index));
            button.addEventListener("keydown", event => {
                const count = entries.length;
                const target = {
                    ArrowRight: (index + 1) % count,
                    ArrowLeft: (index + count - 1) % count,
                    Home: 0,
                    End: count - 1
                }[event.key];
                if (!Number.isInteger(target)) return;
                event.preventDefault();
                select(target);
            });
            list.append(button);
            parent.append(panel);
            return { button, panel };
        });
        select(0, false);
    }

    const container = document.querySelector("#featured-products");
    for (const feature of features) {
        const product = window.CAROL_PRODUCTS?.find(item => item.id === feature.id);
        if (!product) continue;
        const article = node("article", "story");
        const visual = node("div", "story__visual");
        const image = node("img");
        image.loading = "lazy";
        image.width = feature.editorial?.width ?? 800;
        image.height = feature.editorial?.height ?? 800;
        image.alt = product.nome + (feature.editorial?.scene ?? "");
        image.src = feature.editorial?.src ?? product.imagem;
        visual.append(image);
        const copy = node("div", "story__copy");
        const title = node("h3", "", product.nome);
        title.id = "story-" + product.id;
        article.setAttribute("aria-labelledby", title.id);
        const brand = node("p", "eyebrow", product.marca);
        if (product.apresentacao) brand.append(node("span", "", " · " + product.apresentacao));
        copy.append(brand, title, node("p", "story__summary", feature.summary));
        addTabs(copy, feature, title.id);
        const link = node("a", "text-link", "Conhecer produto");
        link.href = "pages/produto.html?id=" + encodeURIComponent(product.id);
        link.setAttribute("aria-label", "Conhecer produto " + product.nome);
        copy.append(link);
        article.append(visual, copy);
        if (feature.editorial) {
            article.classList.add("story--editorial", "story--" + feature.editorial.variant);
            container.before(article);
        } else {
            container.append(article);
        }
    }
})();
