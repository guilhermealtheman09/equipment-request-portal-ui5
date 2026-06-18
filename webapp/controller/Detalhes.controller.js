sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("solicitacao.equipamentos.controller.Detalhes", {
        onInit: function () {
            this.getOwnerComponent().getRouter().getRoute("Detalhes").attachPatternMatched(this._onRouteMatched, this);
        },

        _onRouteMatched: function (oEvent) {
            var sId = oEvent.getParameter("arguments").id;
            var oModel = this.getOwnerComponent().getModel("solicitacoes");
            var aSolicitacoes = oModel.getProperty("/solicitacoes");
            var iIndex = aSolicitacoes.findIndex(function (item) { return String(item.id) === String(sId); });

            if (iIndex >= 0) {
                this.getView().bindElement({ path: "/solicitacoes/" + iIndex, model: "solicitacoes" });
            }
        },

        onVoltar: function () { this.getOwnerComponent().getRouter().navTo("Lista"); },

        formatarStatus: function (sStatus) {
            if (sStatus === "PENDENTE") { return "Warning"; }
            if (sStatus === "APROVADA") { return "Success"; }
            if (sStatus === "REJEITADA") { return "Error"; }
            return "None";
        }
    });
});
