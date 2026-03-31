const express = require('express');
const router = express.Router();
const alunoCompletoControllers = require('../controllers/alunoCompletoControllers');

router.get('/alunoCompleto', alunoCompletoControllers.listarView);

module.exports = router