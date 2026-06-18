sap.ui.define([
    "sap/ui/core/UIComponent",
    "solicitacao/equipamentos/model/models"
], function (UIComponent, models) {
    "use strict";

    return UIComponent.extend("solicitacao.equipamentos.Component", {
        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);
            this.setModel(models.createSolicitacoesModel(), "solicitacoes");
            this.getRouter().initialize();
        }
    });
});
