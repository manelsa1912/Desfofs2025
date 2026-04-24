const express = require('express');
const router = express.Router();
const authController = require('../controllers/AuthController');
const authenticate = require('../middleware/auth');

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Endpoints para autenticação de utilizador
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Registo de utilizador
 *     tags: [Auth]
 *     requestBody:
 *       description: Dados do utilizador para registo
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: user123
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: strongPassword123
 *     responses:
 *       201:
 *         description: Utilizador registado com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.post('/register', authController.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login de utilizador
 *     tags: [Auth]
 *     requestBody:
 *       description: Credenciais para login
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: user123
 *               password:
 *                 type: string
 *                 example: strongPassword123
 *     responses:
 *       200:
 *         description: Login efetuado com sucesso
 *       401:
 *         description: Credenciais inválidas
 */
router.post('/login', authController.login);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Logout de utilizador
 *     tags: [Auth]
 *     requestBody:
 *       description: ID do utilizador para logout
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userID
 *             properties:
 *               userID:
 *                 type: string
 *                 example: 1
 *     responses:
 *       200:
 *         description: Logout efetuado com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.post('/logout', authenticate('ADMIN', 'VIEWER', 'ARTIST'), authController.logout);

module.exports = router;
