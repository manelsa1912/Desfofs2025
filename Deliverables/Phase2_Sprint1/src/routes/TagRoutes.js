const express = require('express');
const router = express.Router();
const tagController = require('../controllers/TagController');
const authenticate = require('../middleware/auth');

/**
 * @swagger
 * tags:
 *   name: Tags
 *   description: Endpoints para gerir tags
 */

/**
 * @swagger
 * /tags/post:
 *   post:
 *     summary: Criar uma nova tag
 *     tags: [Tags]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: Dados da tag a criar
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: 'nature'
 *     responses:
 *       201:
 *         description: Tag criada com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.post('/post', authenticate('ADMIN', 'VIEWER', 'ARTIST'), tagController.createTag);

/**
 * @swagger
 * /tags/put:
 *   put:
 *     summary: Editar uma tag existente
 *     tags: [Tags]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: Dados para atualizar a tag
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tagID
 *               - name
 *             properties:
 *               tagID:
 *                 type: string
 *                 example: 1
 *               name:
 *                 type: string
 *                 example: 'nature'
 *     responses:
 *       201:
 *         description: Tag editada com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.put('/put', authenticate('ADMIN', 'VIEWER', 'ARTIST'), tagController.editTag);

/**
 * @swagger
 * /tags/delete:
 *   delete:
 *     summary: Remover uma tag
 *     tags: [Tags]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: ID da tag a remover
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tagID
 *             properties:
 *               tagID:
 *                 type: string
 *                 example: 1
 *     responses:
 *       201:
 *         description: Tag removida com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.delete('/delete', authenticate('ADMIN', 'VIEWER', 'ARTIST'), tagController.removeTag);

module.exports = router;
