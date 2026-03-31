const express = require("express");
const router = express.Router();

const cursoControllers = require("../controllers/cursoControllers");

router.get("/cursos", cursoControllers.listarTodos);

router.get("/cursos/:id", cursoControllers.buscarPorId);

router.post("/cursos", cursoControllers.criar);

router.put("/cursos/:id", cursoControllers.atualizar);

router.delete("/cursos/:id", cursoControllers.deletar);

module.exports = router
