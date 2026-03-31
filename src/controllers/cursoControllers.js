const cursoModels = require("../models/cursoModels");

async function listarTodos(req, res) {
  try {
    const cursos = await cursoModels.listarTodos();
    res.status(200).json(cursos);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao listar os cursos",
      erro: erro.mensagem,
    });
  }
}

async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ mensagem: "ID inválido" });
    }

    const curso = await cursoModels.buscarPorId(id);

    if (curso) {
      return res.status(200).json(curso);
    } else {
      res.status(404).json({ mensagem: "Curso não encontrado !" });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar curso por ID",
      erro: erro.message,
    });
  }
}

async function criar(req, res) {
  try {
    const { nome_curso, data_abertura, coordenador } = req.body;

    if (!nome_curso || !data_abertura || !coordenador) {
      res.status(400).json({ mensagem: "Preencha todos os campos" });
    }

    const cursoNovo = await cursoModels.criar({
      nome_curso,
      data_abertura,
      coordenador,
    });

    if (cursoNovo) {
      res.status(201).json(cursoNovo);
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao criar o curso",
      erro: erro.mensagem,
    });
  }
}

async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nome_curso, data_abertura, coordenador } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({ mensagem: "ID inválido !" });
    }

    if (!nome_curso || !data_abertura || !coordenador) {
      return res
        .status(400)
        .json({ mensagem: "Todos os campos devem ser preenchidos" });
    }

    const cursoAtualizado = await cursoModels.atualizar(id, {
      nome_curso,
      data_abertura,
      coordenador,
    });

    if (cursoAtualizado) {
      return res.status(200).json(cursoAtualizado);
    } else {
      res.status(404).json({ mensagem: `Curso de ID: ${id} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao atualizar o curso",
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

    const cursoDeletado = await cursoModels.deletar(id);

    if (cursoDeletado) {
      return res.status(200).json({
        mensagem: "Curso deletado com sucesso",
      });
    } else {
      res.status(404).json({ mensagem: `Curso de ID: ${id} não encontrado !` });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao deletar o curso",
      erro: erro.message,
    });
  }
}

module.exports = { listarTodos, buscarPorId, criar, atualizar, deletar };
