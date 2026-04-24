const serviceDB = require("../utils/serviceDB");
const { v4: uuidv4 } = require("uuid");
const AppError = require("../utils/AppError");
const logger = require("../utils/logger");

class TagRepository {
  static async findById(tagID) {
    try {
      const rows = await serviceDB.getJson(`SELECT * FROM tags WHERE id = ?`, [tagID]);
      return rows[0] || null;
    } catch (err) {
      logger.error("DB error finding tag by ID", { tagID, message: err.message });
      throw new AppError("Database error", 500);
    }
  }

  static async findByName(name) {
    try {
      const rows = await serviceDB.getJson(`SELECT * FROM tags WHERE name = ?`, [name]);
      return rows[0] || null;
    } catch (err) {
      logger.error("DB error finding tag by name", { name, message: err.message });
      throw new AppError("Database error", 500);
    }
  }

  static async createTag({ name }) {
    const id = uuidv4();
    try {
      await serviceDB.execute(`INSERT INTO tags (id, name) VALUES (?, ?)`, [id, name]);
      return id;
    } catch (err) {
      logger.error("DB error creating tag", { name, message: err.message });
      throw new AppError("Database error", 500);
    }
  }

  static async editTag({ tagID, name }) {
    try {
      await serviceDB.execute(`UPDATE tags SET name = ? WHERE id = ?`, [name, tagID]);
    } catch (err) {
      logger.error("DB error editing tag", { tagID, name, message: err.message });
      throw new AppError("Database error", 500);
    }
  }

  static async removeTag(tagID) {
    try {
      await serviceDB.execute(`DELETE FROM tags WHERE id = ?`, [tagID]);
    } catch (err) {
      logger.error("DB error removing tag", { tagID, message: err.message });
      throw new AppError("Database error", 500);
    }
  }
}

module.exports = TagRepository;
