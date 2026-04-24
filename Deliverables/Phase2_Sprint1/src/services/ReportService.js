const ReportRepository = require("../repositories/ReportRepository");
const PostService       = require("../services/PostService");
const logger            = require("../utils/logger");
const AppError          = require("../utils/appError");
const { v4: uuidv4 }    = require("uuid");

class ReportService {
  static async createReport({ userID, postID, category, message, meta }) {
    const { ip, path, userAgent } = meta;

    // validações
    if (!userID || !postID || !category || !message) {
      logger.warn("Create report failed: missing fields", { userID, postID, ip, path });
      throw new AppError("Missing required fields", 400);
    }

    // produção de negócio
    await PostService.findById({ postID, meta });
    // findById já lança AppError(404) se não existir

    // persistência
    try {
      const id = await ReportRepository.createReport({ userID, postID, category, message });
      logger.info("Report created", { id, userID, postID, category, ip, path, userAgent });
      return { id };
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error creating report", {
        errorID, userID, postID, category, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error creating report [ref: ${errorID}]`, 500);
    }
  }

  static async editReport({ userID, reportID, category, message, meta }) {
    const { ip, path } = meta;

    // validações
    if (!reportID || !category || !message) {
      logger.warn("Edit report failed: missing fields", { reportID, ip, path });
      throw new AppError("Missing required fields", 400);
    }

    // existência e propriedade
    const report = await ReportRepository.findById(reportID);
    if (report.user_id !== userID) {
      logger.warn("Edit report forbidden", { reportID, userID, ip });
      throw new AppError("Forbidden: cannot edit others' reports", 403);
    }

    // persistência
    try {
      await ReportRepository.editReport({ reportID, category, message });
      logger.info("Report edited", { reportID, userID, category, ip, path });
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error editing report", {
        errorID, reportID, category, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error editing report [ref: ${errorID}]`, 500);
    }
  }

  static async removeReport({ userID, role, reportID, meta }) {
    const { ip, path } = meta;

    // validações
    if (!reportID) {
      logger.warn("Remove report failed: missing fields", { reportID, ip, path });
      throw new AppError("Missing required fields", 400);
    }

    // existência e autorização
    const report = await ReportRepository.findById(reportID);
    if (report.user_id !== userID && role !== "ADMIN") {
      logger.warn("Remove report forbidden", { reportID, userID, role, ip });
      throw new AppError("Forbidden: you don't have permission", 403);
    }

    // persistência
    try {
      await ReportRepository.deleteReport(reportID);
      logger.info("Report removed", { reportID, userID, ip, path });
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error removing report", {
        errorID, reportID, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error removing report [ref: ${errorID}]`, 500);
    }
  }

  static async findById({ reportID, meta }) {
    const { ip, path } = meta;
    if (!reportID) {
      logger.warn("Find report failed: missing fields", { ip, path });
      throw new AppError("Missing required fields", 400);
    }
    try {
      const report = await ReportRepository.findById(reportID);
      logger.info("Report retrieved", { reportID, ip, path });
      return report;
    } catch (err) {
      if (err instanceof AppError) throw err;
      const errorID = uuidv4();
      logger.error("Service error finding report", {
        errorID, reportID, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error finding report [ref: ${errorID}]`, 500);
    }
  }
}

module.exports = ReportService;
