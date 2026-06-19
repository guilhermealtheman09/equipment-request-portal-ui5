sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("solicitacao.equipamentos.controller.Dashboard", {

        onInit: function () {
            var oDashboardModel = new JSONModel({
                total: 0,
                pendentes: 0,
                aprovadas: 0,
                rejeitadas: 0
            });

            this.getView().setModel(oDashboardModel, "dashboard");

            this._carregarIndicadores();
        },

        _carregarIndicadores: function () {
            var oModel = this.getOwnerComponent().getModel();

            if (!oModel) {
                return;
            }

            var oListBinding = oModel.bindList("/Solicitacoes");

            oListBinding.requestContexts().then(function (aContexts) {
                var aSolicitacoes = aContexts.map(function (oContext) {
                    return oContext.getObject();
                });

                this.getView().getModel("dashboard").setData({
                    total: aSolicitacoes.length,
                    pendentes: aSolicitacoes.filter(function (item) {
                        return item.status === "PENDENTE";
                    }).length,
                    aprovadas: aSolicitacoes.filter(function (item) {
                        return item.status === "APROVADA";
                    }).length,
                    rejeitadas: aSolicitacoes.filter(function (item) {
                        return item.status === "REJEITADA";
                    }).length
                });
            }.bind(this)).catch(function () {
                this.getView().getModel("dashboard").setData({
                    total: 0,
                    pendentes: 0,
                    aprovadas: 0,
                    rejeitadas: 0
                });
            }.bind(this));
        },

        onIrLista: function () {
            this.getOwnerComponent().getRouter().navTo("Lista");
        },

        onIrNova: function () {
            this.getOwnerComponent().getRouter().navTo("NovaSolicitacao");
        },

        onIrAprovacao: function () {
            this.getOwnerComponent().getRouter().navTo("Aprovacao");
        },

        onIrConfiguracoes: function () {
            this.getOwnerComponent().getRouter().navTo("Configuracoes");
        },

        formatarStatus: function (sStatus) {
            if (sStatus === "PENDENTE") return "Warning";
            if (sStatus === "APROVADA") return "Success";
            if (sStatus === "REJEITADA") return "Error";
            return "None";
        }
    });
});