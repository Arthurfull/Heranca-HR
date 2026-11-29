var database = require("../database/config")


function inteiro(valor) {
    var numero = Number(valor);
    if (!Number.isInteger(numero)) {
        throw new Error("Valor inválido: esperado um número inteiro.");
    }
    return numero;
}

const ResultadoModel = {


    async criar({ acertos, erros, fkUsuario }) {
        var instrucao = `
            INSERT INTO Quiz (acertos, erros, fkUsuario)
            VALUES (${inteiro(acertos)}, ${inteiro(erros)}, ${inteiro(fkUsuario)});
        `;
        var resultado = await database.executar(instrucao);
        return resultado.insertId;
    },


    async listarTodos() {
        var instrucao = `
            SELECT q.idResultado, q.acertos, q.erros, q.fkUsuario, u.nome
            FROM Quiz q
            LEFT JOIN Usuario u ON u.id = q.fkUsuario
            ORDER BY q.idResultado DESC;
        `;
        return await database.executar(instrucao);
    },


    async buscarPorId(idResultado) {
        var instrucao = `
            SELECT q.idResultado, q.acertos, q.erros, q.fkUsuario, u.nome
            FROM Quiz q
            LEFT JOIN Usuario u ON u.id = q.fkUsuario
            WHERE q.idResultado = ${inteiro(idResultado)};
        `;
        var linhas = await database.executar(instrucao);
        return linhas[0];
    }
};

module.exports = ResultadoModel;
