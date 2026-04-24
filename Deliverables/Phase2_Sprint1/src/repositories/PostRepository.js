const serviceDB = require("../utils/serviceDB");
const logger    = require("../utils/logger");
const AppError  = require("../utils/AppError");
const { v4: uuidv4 } = require("uuid");

class PostRepository {
  static async createPost({ userID, imageURL, caption }) {
    const id = uuidv4();
    try {
      await serviceDB.execute(
        `INSERT INTO posts (id, user_id, image_url, caption, created_at, updated_at)
         VALUES (?, ?, ?, ?, NOW(), NOW())`,
        [id, userID, imageURL, caption]
      );
      return id;
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error creating post", { errorID, userID, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }

  static async editPost({ postID, userID, imageURL, caption }) {
    try {
      await serviceDB.execute(
        `UPDATE posts SET caption = ?, image_url = ?, updated_at = NOW()
         WHERE id = ? AND user_id = ?`,
        [caption, imageURL, postID, userID]
      );
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error editing post", { errorID, postID, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }

  static async removePost(postID) {
    try {
      await serviceDB.execute(`DELETE FROM posts WHERE id = ?`, [postID]);
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error removing post", { errorID, postID, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }

  static async findById(postID) {
    try {
      const rows = await serviceDB.execute(`SELECT * FROM posts WHERE id = ?`, [postID]);
      return rows[0] || null;
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error finding post", { errorID, postID, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }
}

module.exports = PostRepository;
