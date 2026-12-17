(function () {
    "use strict";

    function productMessage(product) {
        const lines = [
            "Olá, Carol!",
            "Gostaria de saber o preço e a disponibilidade deste produto:"
        ];
        for (const [label, field] of [
            ["Marca", product.marca],
            ["Produto", product.nome],
            ["Apresentação", product.apresentacao],
            ["Código de referência", product.codigo]
        ]) {
            const value = String(field ?? "").trim();
            if (value) lines.push(label + ": " + value);
        }
        return lines.join("\n");
    }

    function whatsappUrl(text) {
        const phone = String(window.CAROL_CONFIG?.whatsapp ?? "").trim();
        if (!/^\d{10,15}$/.test(phone) || !text.trim()) return "";
        return "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
    }

    window.CAROL_CONSULTA = { productMessage, whatsappUrl };
})();
