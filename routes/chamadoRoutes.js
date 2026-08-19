// routes/chamadoRoutes.js
// Define os endpoints da API e liga cada um à função correspondente no controller

const express = require('express');
const router = express.Router();
const chamadoController = require('../controllers/chamadoController');

// GET /chamados -> lista todos os chamados
router.get('/', chamadoController.listarChamados);

// GET /chamados/:id -> busca um chamado pelo id
router.get('/:id', chamadoController.buscarChamadoPorId);

// POST /chamados -> cria um novo chamado
router.post('/', chamadoController.criarChamado);

// PUT /chamados/:id -> atualiza um chamado existente
router.put('/:id', chamadoController.atualizarChamado);

// DELETE /chamados/:id -> exclui um chamado
router.delete('/:id', chamadoController.excluirChamado);

module.exports = router;
