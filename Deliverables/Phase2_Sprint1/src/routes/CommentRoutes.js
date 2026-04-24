const express = require('express');
const router = express.Router();
const commentController = require('../controllers/CommentController');
const authenticate = require('../middleware/auth');

/**
 * @swagger
 * tags:
 *   name: Comments
 *   description: Endpoints para gerir comentários
 */

/**
 * @swagger
 * /comments/post:
 *   post:
 *     summary: Criar um novo comentário
 *     tags: [Comments]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: Dados do comentário a criar
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - postID
 *               - message
 *             properties:
 *               postID:
 *                 type: number
 *                 example: 1
 *               message:
 *                 type: string
 *                 example: 'Mensagem do comentário'
 *     responses:
 *       201:
 *         description: Comentário criado com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.post('/post', authenticate('ADMIN', 'VIEWER', 'ARTIST'), commentController.createComment);

/**
 * @swagger
 * /comments/edit:
 *   put:
 *     summary: Editar um comentário existente
 *     tags: [Comments]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: Dados para atualizar o comentário
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - commentID
 *               - message
 *             properties:
 *               commentID:
 *                 type: number
 *                 example: 1
 *               message:
 *                 type: string
 *                 example: 'Mensagem atualizada'
 *     responses:
 *       200:
 *         description: Comentário editado com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.put('/edit', authenticate('ADMIN', 'VIEWER', 'ARTIST'), commentController.editComment);

/**
 * @swagger
 * /comments/delete:
 *   delete:
 *     summary: Remover um comentário
 *     tags: [Comments]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: ID do comentário a remover
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - commentID
 *             properties:
 *               commentID:
 *                 type: number
 *                 example: 1
 *     responses:
 *       200:
 *         description: Comentário removido com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.delete('/delete', authenticate('ADMIN', 'VIEWER', 'ARTIST'), commentController.removeComment);

module.exports = router;
