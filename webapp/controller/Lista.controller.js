sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("solicitacao.equipamentos.controller.Lista", {

        onVoltar: function () {
            this.getOwnerComponent().getRouter().navTo("Dashboard");
        },

        onAplicarFiltros: function () {

            var sPesquisa = this.byId("searchSolicitacoes").getValue();
            var sStatus = this.byId("selectStatus").getSelectedKey();
            var aFiltros = [];

            if (sPesquisa) {
                aFiltros.push(new Filter({
                    filters: [
                        new Filter("colaborador", FilterOperator.Contains, sPesquisa),
                        new Filter("equipamento", FilterOperator.Contains, sPesquisa),
                        new Filter("numero", FilterOperator.Contains, sPesquisa),
                        new Filter("departamento", FilterOperator.Contains, sPesquisa)
                    ],
                    and: false
                }));
            }

            if (sStatus && sStatus !== "TODOS") {
                aFiltros.push(
                    new Filter("status", FilterOperator.EQ, sStatus)
                );
            }

            var oBinding = this.byId("tabelaSolicitacoes").getBinding("items");
            oBinding.filter(aFiltros);
        },


        onAbrirDetalhes: function (oEvent) {

            var oContext = oEvent.getSource().getBindingContext();

            var sId = oContext.getProperty("ID");

            this.getOwnerComponent()
                .getRouter()
                .navTo("Detalhes", {
                    id: sId
                });
        },


        formatarStatus: function (sStatus) {

            if (sStatus === "PENDENTE") {
                return "Warning";
            }

            if (sStatus === "APROVADA") {
                return "Success";
            }

            if (sStatus === "REJEITADA") {
                return "Error";
            }

            return "None";
        }

    });
});