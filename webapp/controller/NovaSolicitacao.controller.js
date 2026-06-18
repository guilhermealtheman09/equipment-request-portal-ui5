sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("solicitacao.equipamentos.controller.NovaSolicitacao", {
        onVoltar: function () { this.getOwnerComponent().getRouter().navTo("Dashboard"); },

        onCriarSolicitacao: function () {
            var oModel = this.getOwnerComponent().getModel("solicitacoes");
            var aSolicitacoes = oModel.getProperty("/solicitacoes");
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

            var iNovoId = aSolicitacoes.length ? Math.max.apply(null, aSolicitacoes.map(function (item) { return item.id; })) + 1 : 1;
            var sDataAtual = new Date().toISOString().split("T")[0];
            var oNovaSolicitacao = {
                id: iNovoId,
                numero: "SOL-" + String(iNovoId).padStart(3, "0"),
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
                dataDecisao: "",
                historico: ["Solicitação criada com status PENDENTE."]
            };

            aSolicitacoes.push(oNovaSolicitacao);
            oModel.setProperty("/solicitacoes", aSolicitacoes);
            MessageToast.show("Solicitação criada com sucesso!");
            this.getOwnerComponent().getRouter().navTo("Lista");
        }
    });
});
