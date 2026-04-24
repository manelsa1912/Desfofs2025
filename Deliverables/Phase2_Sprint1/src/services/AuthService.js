const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const authRepository = require('../repositories/AuthRepository');
const tokenBlacklist = require('../utils/tokenBlacklist');
const logger = require('../utils/logger');
const crypto = require('crypto');
const AppError = require('../utils/appError');
const { v4: uuidv4 } = require('uuid');

class AuthService {

  static async register(username, email, password) {
    try {
      const existingUser = await authRepository.findByUsername(username);

      if (existingUser) {
        logger.warn('Registration attempt with existing username', { username });
        throw new AppError('Username already taken', 400);
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const userData = { username, email, password: hashedPassword };

      const userID = await authRepository.createUser(userData);

      logger.info('User created successfully in DB', { username, userID });
      return { id: userID, username, email };

    } catch (error) {
      if (error instanceof AppError) throw error;

      const errorID = uuidv4();
      logger.error('Service error during user registration', {
        errorID,
        username,
        message: error.message,
        stack: error.stack,
      });
      throw new AppError(`Internal registration error [ref: ${errorID}]`, 500);
    }
  }

  static async login(username, password) {
    try {
      const user = await authRepository.findByUsername(username);

      if (!user) {
        logger.warn('Login failed: user not found', { username });
        throw new AppError('Invalid credentials', 401);
      }

      const validPassword = await bcrypt.compare(password, user.password);

      if (!validPassword) {
        logger.warn('Login failed: invalid password', { username });
        throw new AppError('Invalid credentials', 401);
      }

      const token = jwt.sign(
        { userID: user.id, role: user.role, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );

      logger.info('User authenticated successfully', { username });

      return {
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
        }
      };

    } catch (error) {
      if (error instanceof AppError) throw error;

      const errorID = uuidv4();
      logger.error('Service error during login', {
        errorID,
        username,
        message: error.message,
        stack: error.stack,
      });
      throw new AppError(`Internal login error [ref: ${errorID}]`, 500);
    }
  }

  static async logout(req, token, res) {
    try {
      await tokenBlacklist.add(token);

      logger.info('Token blacklisted for logout', {
        tokenHash: hashToken(token),
        ip: req.ip,
        userAgent: req.get('User-Agent'),
      });

    } catch (err) {
      const errorID = uuidv4();
      logger.error('Logout error in service', {
        errorID,
        message: err.message,
        stack: err.stack,
      });
      throw new AppError(`Internal logout error [ref: ${errorID}]`, 500);
    }
  }
}

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

module.exports = AuthService;
