const express = require('express');
const router = express.Router();
const postController = require('../controllers/PostController');
const authenticate = require('../middleware/auth');

/**
 * @swagger
 * tags:
 *   name: Posts
 *   description: Endpoints para gerir posts
 */

/**
 * @swagger
/**
 * @swagger
 * /posts/post:
 *   post:
 *     summary: Criar um novo post
 *     tags: [Posts]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: Dados do post a criar
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - imageURL
 *               - caption
 *             properties:
 *               imageURL:
 *                 type: string
 *                 example: 'https://example.com/image.jpg'
 *               caption:
 *                 type: string
 *                 example: 'This is a caption'
 *     responses:
 *       201:
 *         description: Post criado com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.post('/post', authenticate('ADMIN', 'ARTIST'), postController.createPost);

/**
 * @swagger
 * /posts/put:
 *   put:
 *     summary: Editar um post existente
 *     tags: [Posts]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: Dados para atualizar o post
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - postID
 *               - imageURL
 *               - caption
 *             properties:
 *               postID:
 *                 type: number
 *                 example: 1
 *               imageURL:
 *                 type: string
 *                 example: 'https://example.com/image.jpg'
 *               caption:
 *                 type: string
 *                 example: 'This is a caption'
 *     responses:
 *       200:
 *         description: Post atualizado com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.put('/put', authenticate('ADMIN', 'ARTIST'), postController.editPost);

/**
 * @swagger
 * /posts/delete:
 *   delete:
 *     summary: Remover um post
 *     tags: [Posts]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: ID do post a remover
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - postID
 *             properties:
 *               postID:
 *                 type: number
 *                 example: 1
 *     responses:
 *       200:
 *         description: Post removido com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.delete('/delete', authenticate('ADMIN', 'ARTIST'), postController.removePost);

/**
 * @swagger
 * /posts/post/{postID}:
 *   get:
 *     summary: Obter um post por ID
 *     tags: [Posts]
 *     security:
 *       - jwtAuth: []
 *     parameters:
 *       - in: path
 *         name: postID
 *         required: true
 *         description: ID do post a obter
 *         schema:
 *           type: number
 *           example: 1
 *     responses:
 *       200:
 *         description: Post encontrado com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.get('/post/:postID', authenticate('ADMIN', 'VIEWER', 'ARTIST', "GUEST"), postController.findById);

module.exports = router;
