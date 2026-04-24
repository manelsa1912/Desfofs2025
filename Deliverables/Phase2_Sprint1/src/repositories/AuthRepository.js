const serviceDB = require('../utils/serviceDB');
const { v4: uuidv4 } = require('uuid');
const logger = require('../utils/logger');

class AuthRepository {

  static async createUser(user) {
    const query = `INSERT INTO users (id, username, email, password, role) VALUES (?, ?, ?, ?, ?)`;
    const id = uuidv4();

    try {
      await serviceDB.execute(query, [id, user.username, user.email, user.password, "VIEWER"]);

      logger.info('User inserted into DB', { username: user.username, userID: id });
      return id;

    } catch (error) {
      const errorID = uuidv4();
      logger.error('DB error in createUser', {
        errorID,
        username: user.username,
        message: error.message,
        stack: error.stack,
      });
      throw new Error(`Database error [ref: ${errorID}, message: ${error.message}]`);
    }
  }

  static async findByUsername(username) {
    const query = `SELECT * FROM users WHERE username = ?`;

    try {
      const rows = await serviceDB.execute(query, [username]);
      return rows.length > 0 ? rows[0] : null;

    } catch (error) {
      const errorID = uuidv4();
      logger.error('DB error in findByUsername', {
        errorID,
        username,
        message: error.message,
        stack: error.stack,
      });
      throw new Error(`Database error [ref: ${errorID}, message: ${error.message}]`);
    }
  }

  static async findByUserId(userId) {
    const query = `SELECT * FROM users WHERE id = ?`;

    try {
      const rows = await serviceDB.execute(query, [userId]);
      return rows.length > 0 ? rows[0] : null;

    } catch (error) {
      const errorID = uuidv4();
      logger.error('DB error in findByUserId', {
        errorID,
        userId,
        message: error.message,
        stack: error.stack,
      });
      throw new Error(`Database error [ref: ${errorID}, message: ${error.message} ]`);
    }
  }

  static async logoutUser(userID) {
    logger.info('User logout entry in repo (noop)', { userID });
    return { success: true, message: `User ${userID} logged out` };
  }
}

module.exports = AuthRepository;
