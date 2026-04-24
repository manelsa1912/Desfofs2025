const serviceDB = require("../utils/serviceDB");
const { v4: uuidv4 } = require("uuid");
const logger    = require("../utils/logger");
const AppError  = require("../utils/AppError");

class UserRepository {
  static async findById(userID) {
    try {
      const rows = await serviceDB.execute(`SELECT * FROM users WHERE id = ?`, [userID]);
      return rows[0] || null;
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error finding user by ID", { errorID, userID, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }

  static async findByEmail(email) {
    try {
      const rows = await serviceDB.execute(`SELECT * FROM users WHERE email = ?`, [email]);
      return rows[0] || null;
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error finding user by email", { errorID, email, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }

  static async findByUsername(username) {
    try {
      const rows = await serviceDB.execute(`SELECT * FROM users WHERE username = ?`, [username]);
      return rows[0] || null;
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error finding user by username", { errorID, username, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }

  static async createUser({ username, email, password, role }) {
    const id = uuidv4();
    try {
      await serviceDB.execute(
        `INSERT INTO users (id, username, email, password, role) VALUES (?, ?, ?, ?, ?)`,
        [id, username, email, password, role]
      );
      return id;
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error creating user", { errorID, username, email, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }

  static async editUser({ id, username, email, password }) {
    try {
      await serviceDB.execute(
        `UPDATE users SET username = ?, email = ?, password = ? WHERE id = ?`,
        [username, email, password, id]
      );
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error editing user", { errorID, id, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }

  static async changeUserRole({ id, role }) {
    try {
      await serviceDB.execute(`UPDATE users SET role = ? WHERE id = ?`, [role, id]);
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error changing user role", { errorID, id, role, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }

  static async removeUser(userID) {
    try {
      await serviceDB.execute(`DELETE FROM users WHERE id = ?`, [userID]);
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error removing user", { errorID, userID, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }
}

module.exports = UserRepository;
