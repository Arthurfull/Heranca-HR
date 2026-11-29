var database = require("../database/config");


function buscarResultadosPorUsuario(idUsuario) {

  var instrucaoSql = `
    SELECT idResultado, acertos, erros
    FROM Quiz
    WHERE fkUsuario = ${idUsuario}
    ORDER BY idResultado ASC;
  `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

module.exports = {
  buscarResultadosPorUsuario
}
