const AuthService = require('../services/AuthService');
const logger = require('../utils/logger');

class AuthController {

  /**
   * Registers a new user with the provided username, email, and password.
   * @param {Request} req - The request object containing username, email, and password in the body.
   * @param {Response} res - The response object to send the result of the registration operation.
   * @returns {Promise<void>} - A promise that resolves when the registration operation is complete.
   * Responds with a 201 status and the user details if successful, 
   * or a 400 status if any required fields are missing, 
   * or a 500 status and an error message if an error occurs.
   */
  static async register(req, res, next) {
    try {
      const { username, email, password } = req.body;

      if (!username || !email || !password) {
        logger.warn('User registration failed: missing fields', { ip: req.ip, path: req.originalUrl });
        return res.status(400).json({ error: "Missing required fields" });
      }

      await AuthService.register(username, email, password);

      logger.info('User registered', { username, ip: req.ip });
      res.status(201).json({ success: true, message: "User registered successfully!" });

    } catch (error) {
      logger.error('Error registering user', { errorMessage: error.message });
      next(error);
    }
  }



  /**
   * Logs in a user with the provided credentials.
   * @param {Request} req - The request object containing username and password in the body.
   * @param {Response} res - The response object to send the result of the login operation.
   * @returns {Promise<void>} - A promise that resolves when the login operation is complete.
   * Responds with a 200 status and an object containing a token and user details if successful,
   * or a 401 status and an error message if authentication fails.
   */
  static async login(req, res, next) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        logger.warn('Login failed: missing fields', {
          ip: req.ip,
          path: req.originalUrl,
          method: req.method,
          userAgent: req.get('User-Agent'),
        });
        return res.status(400).json({ error: "Missing required fields" });
      }

      const result = await AuthService.login(username, password);

      logger.info('User logged in successfully', {
        username,
        ip: req.ip,
        path: req.originalUrl,
        method: req.method,
        userAgent: req.get('User-Agent'),
      });

      res.status(200).json({ token: result.token, user: result.user });

    } catch (error) {
      const errorID = require('uuid').v4();
      logger.warn('Authentication failure', {
        errorID,
        username: req.body.username || 'unknown',
        ip: req.ip,
        path: req.originalUrl,
        method: req.method,
        userAgent: req.get('User-Agent'),
        message: error.message, // e.g. 'User not found' or 'Invalid password'
      });
      res.status(401).json({
        error: 'Authentication failed.',
        reference: errorID,
      });
    }
  }



  /**
   * Logs out a user by their ID.
   * @param {Request} req - The request object containing the user ID in the body.
   * @param {Response} res - The response object to send the result of the logout operation.
   * @returns {Promise<void>} - A promise that resolves when the logout operation is complete.
   * Responds with a 200 status and a success message if successful, or a 500 status and an error message if an error occurs.
   */
  static async logout(req, res, next) {
    try {
      const authHeader = req.headers.authorization;
      const token = authHeader?.split(' ')[1];

      if (!token) {
        logger.warn('Logout failed: no token provided', {
          ip: req.ip,
          path: req.originalUrl,
          method: req.method,
          userAgent: req.get('User-Agent'),
        });
        return res.status(400).json({ error: 'No token provided' });
      }

      // Blacklist token
      await AuthService.logout(req, token, res);

      logger.info('User logged out', {
        userID: req.user?.userID || 'Guest',
        username: req.user?.username || 'Guest',
        ip: req.ip,
        path: req.originalUrl,
        method: req.method,
        userAgent: req.get('User-Agent'),
      });

      res.status(200).json({ success: true, message: 'User logged out successfully!' });

    } catch (error) {
      const errorID = require('uuid').v4();
      logger.error('Logout error', {
        errorID,
        message: error.message,
        stack: error.stack,
        ip: req.ip,
        path: req.originalUrl,
        method: req.method,
        userAgent: req.get('User-Agent'),
      });
      res.status(500).json({
        error: 'An unexpected error occurred during logout.',
        reference: errorID,
      });
    }
  }

}


module.exports = AuthController;
