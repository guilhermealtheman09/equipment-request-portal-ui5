sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("solicitacao.equipamentos.controller.NovaSolicitacao", {

        onVoltar: function () {
            this.getOwnerComponent().getRouter().navTo("Dashboard");
        },

        onCriarSolicitacao: function () {
            var oModel = this.getOwnerComponent().getModel();

            var sColaborador = this.byId("inputColaborador").getValue().trim();
            var sEmail = this.byId("inputEmail").getValue().trim();
            var sDepartamento = this.byId("inputDepartamento").getValue().trim();
            var sEquipamento = this.byId("selectEquipamento").getSelectedKey();
            var iQuantidade = Number(this.byId("inputQuantidade").getValue());
            var sJustificativa = this.byId("inputJustificativa").getValue().trim();

            if (!sColaborador || !sEmail || !sDepartamento || !sEquipamento || !iQuantidade || !sJustificativa) {
                MessageBox.error("Preencha todos os campos obrigatórios.");
                return;
            }

            if (iQuantidade <= 0) {
                MessageBox.error("A quantidade deve ser maior que zero.");
                return;
            }

            var sDataAtual = new Date().toISOString().split("T")[0];

            var oNovaSolicitacao = {
                numero: "SOL-" + Date.now(),
                dataCriacao: sDataAtual,
                ultimaAtualizacao: sDataAtual,
                colaborador: sColaborador,
                email: sEmail,
                departamento: sDepartamento,
                equipamento: sEquipamento,
                quantidade: iQuantidade,
                justificativa: sJustificativa,
                status: "PENDENTE",
                observacaoGestor: "",
                dataDecisao: null
            };

            var oListBinding = oModel.bindList("/Solicitacoes");

            oListBinding.create(oNovaSolicitacao).created().then(function () {
                MessageToast.show("Solicitação criada com sucesso!");
                this.getOwnerComponent().getRouter().navTo("Lista");
            }.bind(this)).catch(function () {
                MessageBox.error("Erro ao criar solicitação no backend.");
            });
        }
    });
});