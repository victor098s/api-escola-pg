const express = require("express");
const router = express.Router();

const turmasControllers = require("../controllers/turmasControllers");

router.get("/turmas", turmasControllers.listarTodos);

router.get("/turmas/:id", turmasControllers.buscarPorId);

router.post("/turmas", turmasControllers.criar);

router.put("/turmas/:id", turmasControllers.atualizar);

router.delete("/turmas/:id", turmasControllers.deletar);

module.exports = router
