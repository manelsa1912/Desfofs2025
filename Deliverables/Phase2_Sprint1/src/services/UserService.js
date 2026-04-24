const userRepository = require("../repositories/UserRepository");
const bcrypt = require("bcrypt");
const logger = require("../utils/logger");
const AppError = require("../utils/AppError");
const { v4: uuidv4 } = require("uuid");

class UserService {
  static async createUser({ username, email, password, role, meta }) {
    const { ip, path, method, userAgent } = meta;
    if (!username || !email || !password || !role) {
      logger.warn("Create user failed: missing fields", { ip, path, method });
      throw new AppError("Missing required fields", 400);
    }

    const existing = await userRepository.findByEmail(email);
    if (existing) {
      logger.warn("Create user conflict: email exists", { email, ip });
      throw new AppError("User already exists", 409);
    }

    try {
      const hashed = await bcrypt.hash(password, 10);
      const id = await userRepository.createUser({ username, email, password: hashed, role });
      logger.info("User created", { id, username, email, role, ip, method, userAgent });
      return { id };
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error creating user", {
        errorID, username, email, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error creating user [ref: ${errorID}]`, 500);
    }
  }

  static async editUser({ userID, username, email, password, meta }) {
    const { ip, path } = meta;
    if (!userID || !username || !email || !password) {
      logger.warn("Edit user failed: missing fields", { userID, ip, path });
      throw new AppError("Missing required fields", 400);
    }

    const existing = await userRepository.findById(userID);
    if (!existing) {
      logger.warn("Edit user failed: not found", { userID, ip });
      throw new AppError("User not found", 404);
    }

    try {
      const hashed = await bcrypt.hash(password, 10);
      await userRepository.editUser({ id: userID, username, email, password: hashed });
      logger.info("User edited", { userID, username, email, ip, path });
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error editing user", {
        errorID, userID, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error editing user [ref: ${errorID}]`, 500);
    }
  }

  static async changeUserRole({ requesterRole, username, newRole, meta }) {
    const { ip, path } = meta;
    if (!username || !newRole) {
      logger.warn("Change role failed: missing fields", { username, ip, path });
      throw new AppError("Missing required fields", 400);
    }
    if (requesterRole !== "ADMIN") {
      logger.warn("Change role forbidden", { username, requesterRole, ip });
      throw new AppError("Forbidden: admin only", 403);
    }

    const existing = await userRepository.findByUsername(username);
    if (!existing) {
      logger.warn("Change role failed: user not found", { username, ip });
      throw new AppError("User not found", 404);
    }

    try {
      await userRepository.changeUserRole({ id: existing.id, role: newRole });
      logger.info("User role changed", { username, newRole, ip, path });
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error changing user role", {
        errorID, username, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error changing role [ref: ${errorID}]`, 500);
    }
  }

  static async removeUser({ targetUserID, requester, meta }) {
    const { ip, path } = meta;
    if (!targetUserID) {
      logger.warn("Remove user failed: missing targetUserID", { ip, path });
      throw new AppError("Missing required field: userID", 400);
    }
    const existing = await userRepository.findById(targetUserID);
    if (!existing) {
      logger.warn("Remove user failed: not found", { targetUserID, ip });
      throw new AppError("User not found", 404);
    }
    if (requester.userID !== targetUserID && requester.role !== "ADMIN") {
      logger.warn("Remove user forbidden", { targetUserID, requester, ip });
      throw new AppError("Forbidden: cannot remove this user", 403);
    }

    try {
      await userRepository.removeUser(targetUserID);
      logger.info("User removed", { targetUserID, by: requester.userID, ip, path });
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error removing user", {
        errorID, targetUserID, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error removing user [ref: ${errorID}]`, 500);
    }
  }

  static async findById({ userID, meta }) {
    const { ip, path } = meta;
    if (!userID) {
      logger.warn("Find user failed: missing userID", { ip, path });
      throw new AppError("Missing required field: userID", 400);
    }
    try {
      const user = await userRepository.findById(userID);
      if (!user) {
        logger.warn("Find user failed: not found", { userID, ip });
        throw new AppError("User not found", 404);
      }
      logger.info("User retrieved", { userID, ip, path });
      return user;
    } catch (err) {
      if (err instanceof AppError) throw err;
      const errorID = uuidv4();
      logger.error("Service error finding user", {
        errorID, userID, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error finding user [ref: ${errorID}]`, 500);
    }
  }
}

module.exports = UserService;
