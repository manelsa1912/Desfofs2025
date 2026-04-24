const serviceDB = require("../utils/serviceDB");
const logger    = require("../utils/logger");
const AppError  = require("../utils/AppError");
const { v4: uuidv4 } = require("uuid");

class ReportRepository {
  static async findById(reportID) {
    try {
      const rows = await serviceDB.execute(`SELECT * FROM reports WHERE id = ?`, [reportID]);
      if (rows.length === 0) {
        throw new AppError("Report not found", 404);
      }
      return rows[0];
    } catch (err) {
      if (err instanceof AppError) throw err;
      const errorID = uuidv4();
      logger.error("DB error finding report", { errorID, reportID, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }

  static async createReport({ userID, postID, category, message }) {
    const id = uuidv4();
    try {
      await serviceDB.execute(
        `INSERT INTO reports (id, user_id, post_id, category, message, created_at)
         VALUES (?, ?, ?, ?, ?, NOW())`,
        [id, userID, postID, category, message]
      );
      return id;
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error creating report", {
        errorID, userID, postID, category, message: err.message
      });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }

  static async editReport({ reportID, category, message }) {
    try {
      await serviceDB.execute(
        `UPDATE reports SET category = ?, message = ?, updated_at = NOW()
         WHERE id = ?`,
        [category, message, reportID]
      );
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error editing report", { errorID, reportID, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }

  static async deleteReport(reportID) {
    try {
      await serviceDB.execute(`DELETE FROM reports WHERE id = ?`, [reportID]);
    } catch (err) {
      const errorID = uuidv4();
      logger.error("DB error deleting report", { errorID, reportID, message: err.message });
      throw new AppError(`Database error [ref: ${errorID}]`, 500);
    }
  }
}

module.exports = ReportRepository;
