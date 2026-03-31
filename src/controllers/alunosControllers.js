const alunosModels = require("../models/alunosModels");

async function listarTodos(req, res) {
  try {
    const alunos = await alunosModels.listarTodos();
    res.status(200).json(alunos);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao listar os alunos",
      erro: erro.message,
    });
  }
}

async function buscarPorRM(req, res) {
  try {
    const rm = parseInt(req.params.rm);

    if (isNaN(rm)) {
      return res.status(400).json({ mensagem: "RM inválido" });
    }

    const alunos = await alunosModels.buscarPorRM(rm);

    if (alunos) {
      res.status(200).json(alunos);
    } else {
      res.status(404).json({ mensagem: "Aluno não encontrado !" });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar aluno por RM",
      erro: erro.message,
    });
  }
}

async function criar(req, res) {
  try {
    const { nome, email, telefone, rg, turma_id } = req.body;

    if (!nome || !email || !telefone || !rg || !turma_id) {
      res.status(400).json({ mensagem: "Preencha todos os campos" });
    }

    const alunoNovo = await alunosModels.criar({
      nome,
      email,
      telefone,
      rg,
      turma_id,
    });

    if (alunoNovo) {
      res.status(201).json(alunoNovo);
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao criar o aluno",
      erro: erro.message,
    });
  }
}

async function atualizar(req, res) {
  try {
    const rm = parseInt(req.params.rm);
    const { nome, email, telefone, rg, turma_id } = req.body;

    if (isNaN(rm)) {
      return res.status(400).json({ mensagem: "RM inválido !" });
    }

    if (!nome || !email || !telefone || !rg || !turma_id) {
      return res
        .status(400)
        .json({ mensagem: "Todos os campos devem ser preenchidos" });
    }

    const alunoAtualizado = await alunosModels.atualizar(rm, {
      nome,
      email,
      telefone,
      rg,
      turma_id,
    });

    if (alunoAtualizado) {
      return res.status(200).json(alunoAtualizado);
    } else {
      res.status(404).json({ mensagem: `Aluno de RM ${rm} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao atualizar o aluno",
      erro: erro.message,
    });
  }
}

async function deletar(req, res) {
  try {
    const rm = parseInt(req.params.rm);

    if (isNaN(rm)) {
      return res.status(400).json({
        mensagem: "RM inválido",
      });
    }

    const alunoDeletado = await alunosModels.deletar(rm);

    if (alunoDeletado) {
      return res.status(200).json({
        mensagem: "Aluno deletado com sucesso",
      });
    } else {
      res.status(404).json({ mensagem: `Aluno de RM: ${rm} não encontrado !` });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao deletar o aluno",
      erro: erro.message,
    });
  }
}

module.exports = { listarTodos, buscarPorRM, criar, atualizar, deletar };
