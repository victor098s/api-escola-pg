const turmasModels = require("../models/turmasModels");

async function listarTodos(req, res) {
  try {
    const turmas = await turmasModels.listarTodos();
    res.status(200).json(turmas);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao listar as turmas",
      erro: erro.message,
    });
  }
}

async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({ mensagem: "ID inválido" });
    }

    const turmas = await turmasModels.buscarPorId(id);

    if (turmas) {
      res.status(200).json(turmas);
    } else {
      res.status(404).json({ mensagem: "Turma não encontrada !" });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar turma por ID",
      erro: erro.message,
    });
  }
}

async function criar(req, res) {
  try {
    const { nome_turma, qtd_alunos, curso_id } = req.body;

    if (!nome_turma || !qtd_alunos || !curso_id) {
      res.status(400).json({ mensagem: "Preencha todos os campos" });
    }

    const turmaNova = await turmasModels.criar({
      nome_turma,
      qtd_alunos,
      curso_id,
    });

    if (turmaNova) {
      res.status(201).json(turmaNova);
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao criar a turma",
      erro: erro.mensagem,
    });
  }
}

async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nome_turma, qtd_alunos, curso_id } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({ mensagem: "ID inválido !" });
    }

    if (!nome_turma || !qtd_alunos || !curso_id) {
      return res
        .status(400)
        .json({ mensagem: "Todos os campos devem ser preenchidos" });
    }

    const turmaAtualizada = await turmasModels.atualizar(id, {
      nome_turma,
      qtd_alunos,
      curso_id,
    });

    if (turmaAtualizada) {
      return res.status(200).json(turmaAtualizada);
    } else {
      res.status(404).json({ mensagem: `Turma de ID: ${id} não encontrada` });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao atualizar a turma",
      erro: erro.message,
    });
  }
}

async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    const turmaDeletada = await turmasModels.deletar(id);

    if (turmaDeletada) {
      return res.status(200).json({
        mensagem: "Turma deletado com sucesso",
      });
    } else {
      res.status(404).json({ mensagem: `Turma de ID: ${id} não encontrado !` });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao deletar o turma",
      erro: erro.message,
    });
  }
}

module.exports = { listarTodos, buscarPorId, criar, atualizar, deletar };
