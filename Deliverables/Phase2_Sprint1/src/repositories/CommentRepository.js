const serviceDB = require("../utils/serviceDB");
const logger    = require("../utils/logger");
const AppError  = require("../utils/AppError");
const { v4: uuidv4 } = require("uuid");

class CommentRepository {
  static async findById(commentID) {
    try {
      const rows = await serviceDB.execute(`SELECT * FROM comments WHERE id = ?`, [commentID]);
      if (rows.length === 0) {
        throw new AppError("Comment not found", 404);
      }
      return rows[0];
    } catch (err) {
      if (err instanceof AppError) throw err;
      const errorID = uuidv4();
      logger.error("DB error finding comment", { errorID, commentID, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }

  static async createComment({ userID, postID, message }) {
    const id = uuidv4();
    try {
      await serviceDB.execute(
        `INSERT INTO comments (id, user_id, post_id, message) VALUES (?, ?, ?, ?)`,
        [id, userID, postID, message]
      );
      return id;
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error creating comment", { errorID, userID, postID, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }

  static async editComment({ commentID, message }) {
    try {
      await serviceDB.execute(`UPDATE comments SET message = ? WHERE id = ?`, [message, commentID]);
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error editing comment", { errorID, commentID, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }

  static async delete(commentID) {
    try {
      await serviceDB.execute(`DELETE FROM comments WHERE id = ?`, [commentID]);
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error deleting comment", { errorID, commentID, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }
}

module.exports = CommentRepository;
