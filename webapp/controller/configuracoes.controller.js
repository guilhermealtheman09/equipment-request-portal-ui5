sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("solicitacao.equipamentos.controller.Configuracoes", {
        onVoltar: function () {
            this.getOwnerComponent().getRouter().navTo("Dashboard");
        },

        onToggleTheme: function (oEvent) {
            var bLight = oEvent.getParameter("state");

            if (bLight) {
                document.body.classList.add("lightMode");
                MessageToast.show("Modo claro ativado");
            } else {
                document.body.classList.remove("lightMode");
                MessageToast.show("Modo escuro ativado");
            }
        },

        onToggleCompact: function (oEvent) {
            var bCompact = oEvent.getParameter("state");

            if (bCompact) {
                document.body.classList.add("compactMode");
                MessageToast.show("Modo compacto ativado");
            } else {
                document.body.classList.remove("compactMode");
                MessageToast.show("Modo confortável ativado");
            }
        },

        onToggleCards: function (oEvent) {
            MessageToast.show(
                oEvent.getParameter("state")
                    ? "Cards do dashboard ativados"
                    : "Cards do dashboard ocultados"
            );
        },

        onToggleNotificacoes: function (oEvent) {
            MessageToast.show(
                oEvent.getParameter("state")
                    ? "Notificações ativadas"
                    : "Notificações desativadas"
            );
        }
    });
});