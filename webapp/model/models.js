sap.ui.define([
    "sap/ui/model/json/JSONModel"
], function (JSONModel) {
    "use strict";

    return {
        createSolicitacoesModel: function () {
            var oData = {
                solicitacoes: [
                    {
                        id: 1,
                        numero: "SOL-001",
                        dataCriacao: "2026-06-17",
                        ultimaAtualizacao: "2026-06-17",
                        colaborador: "Guilherme Altheman",
                        email: "guilherme@empresa.com",
                        departamento: "TI",
                        equipamento: "Notebook",
                        quantidade: 1,
                        justificativa: "Necessário para execução das atividades do projeto.",
                        status: "PENDENTE",
                        observacaoGestor: "",
                        dataDecisao: "",
                        historico: ["Solicitação criada com status PENDENTE."]
                    },
                    {
                        id: 2,
                        numero: "SOL-002",
                        dataCriacao: "2026-06-16",
                        ultimaAtualizacao: "2026-06-16",
                        colaborador: "Maria Santos",
                        email: "maria@empresa.com",
                        departamento: "Financeiro",
                        equipamento: "Monitor",
                        quantidade: 2,
                        justificativa: "Necessário para melhoria da produtividade.",
                        status: "APROVADA",
                        observacaoGestor: "Solicitação aprovada.",
                        dataDecisao: "2026-06-16",
                        historico: ["Solicitação criada com status PENDENTE.", "Solicitação aprovada pelo gestor."]
                    },
                    {
                        id: 3,
                        numero: "SOL-003",
                        dataCriacao: "2026-06-15",
                        ultimaAtualizacao: "2026-06-15",
                        colaborador: "João Pereira",
                        email: "joao@empresa.com",
                        departamento: "RH",
                        equipamento: "Headset",
                        quantidade: 1,
                        justificativa: "Uso em reuniões e entrevistas.",
                        status: "REJEITADA",
                        observacaoGestor: "Equipamento indisponível no momento.",
                        dataDecisao: "2026-06-15",
                        historico: ["Solicitação criada com status PENDENTE.", "Solicitação rejeitada pelo gestor."]
                    }
                ]
            };
            return new JSONModel(oData);
        }
    };
});
