const express = require('express');
const router = express.Router();
const reportController = require('../controllers/ReportController');
const authenticate = require('../middleware/auth');

/**
 * @swagger
 * tags:
 *   name: Reports
 *   description: Endpoints para gerir relatórios
 */

/**
 * @swagger
 * /reports/post:
 *   post:
 *     summary: Criar um novo relatório
 *     tags: [Reports]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: Dados do relatório a criar
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - postID
 *               - category
 *               - message
 *             properties:
 *               postID:
 *                 type: number
 *                 example: 1
 *               category:
 *                 type: string
 *                 example: 'nature'
 *               message:
 *                 type: string
 *                 example: 'Foto ofensiva ou fora do contexto'
 *     responses:
 *       201:
 *         description: Relatório criado com sucesso
 *       400:
 *         description: Campos obrigatórios em falta
 *       500:
 *         description: Erro interno no servidor
 */
router.post('/post', authenticate('ADMIN', 'VIEWER', 'ARTIST'), reportController.createReport);

/**
 * @swagger
 * /reports/edit:
 *   put:
 *     summary: Editar um relatório existente
 *     tags: [Reports]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: Dados para atualizar o relatório
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - reportID
 *               - category
 *               - message
 *             properties:
 *               reportID:
 *                 type: number
 *                 example: 1
 *               category:
 *                 type: string
 *                 example: 'spam'
 *               message:
 *                 type: string
 *                 example: 'Relatório atualizado com mais detalhes'
 *     responses:
 *       200:
 *         description: Relatório editado com sucesso
 *       400:
 *         description: Campos obrigatórios em falta
 *       403:
 *         description: Proibido editar este relatório
 *       404:
 *         description: Relatório não encontrado
 *       500:
 *         description: Erro interno no servidor
 */
router.put('/edit', authenticate('ADMIN', 'VIEWER', 'ARTIST'), reportController.editReport);

/**
 * @swagger
 * /reports/delete:
 *   delete:
 *     summary: Remover um relatório
 *     tags: [Reports]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: ID do relatório a remover
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - reportID
 *             properties:
 *               reportID:
 *                 type: number
 *                 example: 1
 *     responses:
 *       200:
 *         description: Relatório removido com sucesso
 *       400:
 *         description: Campos obrigatórios em falta
 *       403:
 *         description: Proibido remover este relatório
 *       404:
 *         description: Relatório não encontrado
 *       500:
 *         description: Erro interno no servidor
 */
router.delete('/delete', authenticate('ADMIN', 'VIEWER', 'ARTIST'), reportController.removeReport);

module.exports = router;
