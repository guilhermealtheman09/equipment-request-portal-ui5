sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], function (Controller, MessageBox, MessageToast) {
    "use strict";

    return Controller.extend("solicitacao.equipamentos.controller.Aprovacao", {

        onVoltar: function () {
            this.getOwnerComponent().getRouter().navTo("Dashboard");
        },

        mostrarPendentes: function (sStatus) {
            return sStatus === "PENDENTE";
        },

        onAprovar: function (oEvent) {
            this._alterarStatus(oEvent, "APROVADA");
        },

        onRejeitar: function (oEvent) {
            this._alterarStatus(oEvent, "REJEITADA");
        },

        _alterarStatus: function (oEvent, sNovoStatus) {

            var oContext = oEvent.getSource().getBindingContext();

            if (oContext.getProperty("status") !== "PENDENTE") {
                MessageBox.error("Apenas solicitações pendentes podem ser analisadas.");
                return;
            }

            var sTexto = sNovoStatus === "APROVADA" ? "aprovar" : "rejeitar";

            MessageBox.confirm("Deseja realmente " + sTexto + " esta solicitação?", {
                onClose: function (sAction) {

                    if (sAction === MessageBox.Action.OK) {

                        var sDataAtual = new Date()
                            .toISOString()
                            .split("T")[0];

                        oContext.setProperty("status", sNovoStatus);
                        oContext.setProperty("ultimaAtualizacao", sDataAtual);
                        oContext.setProperty("dataDecisao", sDataAtual);
                        oContext.setProperty(
                            "observacaoGestor",
                            sNovoStatus === "APROVADA"
                                ? "Solicitação aprovada pelo gestor."
                                : "Solicitação rejeitada pelo gestor."
                        );

                        MessageToast.show(
                            "Solicitação " +
                            sNovoStatus.toLowerCase() +
                            " com sucesso!"
                        );
                    }
                }
            });
        }
    });
});
