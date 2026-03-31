const express = require("express");
const router = express.Router();

const alunosControllers = require("../controllers/alunosControllers");

router.get("/alunos", alunosControllers.listarTodos);

router.get("/alunos/:rm", alunosControllers.buscarPorRM);

router.post("/alunos", alunosControllers.criar);

router.put("/alunos/:rm", alunosControllers.atualizar);

router.delete("/alunos/:rm", alunosControllers.deletar);

module.exports = router
