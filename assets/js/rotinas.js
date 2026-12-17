// As instruções individuais vêm das fontes do cadastro. A seleção é editorial.
(function () {
    "use strict";
    const serum = "biozenthi-piugene-serum-vitamina-c-50";
    const daytime = [
        {
            id: "herbia-espuma-de-limpeza-facial",
            label: "Limpeza",
            tone: "sage",
            note: "A Herbia orienta massagear a espuma na pele seca e enxaguar após cerca de um minuto."
        },
        {
            id: serum,
            label: "Sérum",
            tone: "amber",
            note: "A Biozenthi indica o sérum para a pele limpa e seca, antes de cremes e protetores."
        },
        {
            id: "herbia-gel-creme-facial-triplo-acido-hialuronico",
            label: "Hidratação",
            tone: "rose",
            note: "A Herbia sugere massagear o gel creme do centro do rosto para fora e deixar a pele absorvê-lo."
        },
        {
            id: "biozenthi-onface-protetor-solar-facial-fps-65",
            label: "Proteção",
            tone: "sand",
            note: "A Biozenthi orienta aplicar uma camada generosa no rosto seco antes da exposição ao sol e reaplicar conforme o rótulo."
        }
    ];
    const byHost = new Map(daytime.map(step => [step.id, daytime]));

    window.CAROL_ROUTINES = {
        resolve(id, products) {
            const steps = byHost.get(id);
            if (!steps) return [];
            const result = steps.filter(step => step.id !== id).map(step => ({
                ...step, product: products.find(item => item.id === step.id)
            }));
            if (result.some(step => !step.product?.imagem)) return [];
            return result;
        }
    };
})();
