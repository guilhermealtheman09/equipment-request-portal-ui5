sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], function (Controller, MessageBox, MessageToast) {
    "use strict";

    return Controller.extend("solicitacao.equipamentos.controller.Aprovacao", {
        onVoltar: function () { this.getOwnerComponent().getRouter().navTo("Dashboard"); },
        mostrarPendentes: function (sStatus) { return sStatus === "PENDENTE"; },
        onAprovar: function (oEvent) { this._alterarStatus(oEvent, "APROVADA"); },
        onRejeitar: function (oEvent) { this._alterarStatus(oEvent, "REJEITADA"); },

        _alterarStatus: function (oEvent, sNovoStatus) {
            var oContext = oEvent.getSource().getBindingContext("solicitacoes");
            var sPath = oContext.getPath();
            var oModel = this.getOwnerComponent().getModel("solicitacoes");
            var oSolicitacao = Object.assign({}, oModel.getProperty(sPath));

            if (oSolicitacao.status !== "PENDENTE") {
                MessageBox.error("Apenas solicitações pendentes podem ser analisadas.");
                return;
            }

            var sTexto = sNovoStatus === "APROVADA" ? "aprovar" : "rejeitar";
            MessageBox.confirm("Deseja realmente " + sTexto + " esta solicitação?", {
                onClose: function (sAction) {
                    if (sAction === MessageBox.Action.OK) {
                        var sDataAtual = new Date().toISOString().split("T")[0];
                        oSolicitacao.status = sNovoStatus;
                        oSolicitacao.ultimaAtualizacao = sDataAtual;
                        oSolicitacao.dataDecisao = sDataAtual;
                        oSolicitacao.observacaoGestor = sNovoStatus === "APROVADA" ? "Solicitação aprovada pelo gestor." : "Solicitação rejeitada pelo gestor.";
                        oSolicitacao.historico = oSolicitacao.historico || [];
                        oSolicitacao.historico.push("Solicitação " + sNovoStatus.toLowerCase() + " pelo gestor.");
                        oModel.setProperty(sPath, oSolicitacao);
                        MessageToast.show("Solicitação " + sNovoStatus.toLowerCase() + " com sucesso!");
                    }
                }
            });
        }
    });
});
