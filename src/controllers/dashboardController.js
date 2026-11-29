var dashboardModel = require("../models/dashboardModel");

function buscarResultadosPorUsuario(req, res) {
  var idUsuario = Number(req.params.idUsuario);


  if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
    res.status(400).send("idUsuario inválido!");
    return;
  }

  dashboardModel.buscarResultadosPorUsuario(idUsuario).then((resultado) => {

    res.status(200).json(resultado);
  }).catch(function (erro) {
    console.log(erro);
    console.log("Houve um erro ao buscar os resultados: ", erro.sqlMessage);
    res.status(500).json(erro.sqlMessage);
  });
}

module.exports = {
  buscarResultadosPorUsuario
}
