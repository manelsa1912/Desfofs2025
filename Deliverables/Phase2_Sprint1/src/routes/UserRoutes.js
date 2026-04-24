const express = require('express');
const router = express.Router();
const userController = require('../controllers/UserController');
const authenticate = require('../middleware/auth');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Endpoints to manage users
 */

/**
 * @swagger
 * /users/post:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: User data to create
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *               - role
 *             properties:
 *               username:
 *                 type: string
 *                 example: 'johndoe'
 *               email:
 *                 type: string
 *                 example: 'john.doe@example.com'
 *               password:
 *                 type: string
 *                 example: 'password123'
 *               role:
 *                 type: string
 *                 example: 'ARTIST'
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Missing required fields
 *       500:
 *         description: Server error
 */
router.post('/post', authenticate('ADMIN'), userController.createUser);

/**
 * @swagger
 * /users/edit:
 *   put:
 *     summary: Edit the authenticated user
 *     tags: [Users]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: Data to update for the authenticated user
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
 *                 example: 'johndoe'
 *               email:
 *                 type: string
 *                 example: 'john.doe@example.com'
 *               password:
 *                 type: string
 *                 example: 'newpassword123'
 *     responses:
 *       200:
 *         description: User updated successfully
 *       400:
 *         description: Missing required fields
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.put('/edit', authenticate('ADMIN', 'VIEWER', 'ARTIST'), userController.editUser);

/**
 * @swagger
 * /users/editRole:
 *   put:
 *     summary: Change a user’s role (admin only)
 *     tags: [Users]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: Data to update user role
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - role
 *             properties:
 *               username:
 *                 type: string
 *                 example: 'johndoe'
 *               role:
 *                 type: string
 *                 example: 'ADMIN'
 *     responses:
 *       200:
 *         description: User role updated successfully
 *       400:
 *         description: Missing required fields
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.put('/editRole', authenticate('ADMIN'), userController.changeUserRole);


/**
 * @swagger
 * /users/delete:
 *   delete:
 *     summary: Remove a user
 *     tags: [Users]
 *     security:
 *       - jwtAuth: []
 *     requestBody:
 *       description: ID of the user to remove
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userID
 *             properties:
 *               userID:
 *                 type: number
 *                 example: 1
 *     responses:
 *       200:
 *         description: User removed successfully
 *       400:
 *         description: Missing required fields
 *       403:
 *         description: Permission denied to remove this user
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.delete('/delete', authenticate('ADMIN', 'VIEWER', 'ARTIST'), userController.removeUser);

module.exports = router;
