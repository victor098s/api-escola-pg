const alunoCompletoModels = require("../models/alunoCompletoModels");

async function listarView(req, res) {
  try {
    const alunoCompleto = await alunoCompletoModels.listarView();
    res.status(200).json(alunoCompleto);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Não foi possível listar a view de alunos completos",
      erro: erro.message,
    });
  }
}

module.exports = {listarView}