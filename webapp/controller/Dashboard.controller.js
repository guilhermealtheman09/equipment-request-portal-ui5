sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("solicitacao.equipamentos.controller.Dashboard", {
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

        contarPendentes: function (aSolicitacoes) {
            return aSolicitacoes.filter(function (item) {
                return item.status === "PENDENTE";
            }).length;
        },

        contarAprovadas: function (aSolicitacoes) {
            return aSolicitacoes.filter(function (item) {
                return item.status === "APROVADA";
            }).length;
        },

        contarRejeitadas: function (aSolicitacoes) {
            return aSolicitacoes.filter(function (item) {
                return item.status === "REJEITADA";
            }).length;
        },

        formatarStatus: function (sStatus) {
            if (sStatus === "PENDENTE") return "Warning";
            if (sStatus === "APROVADA") return "Success";
            if (sStatus === "REJEITADA") return "Error";
            return "None";
        }
    });
});