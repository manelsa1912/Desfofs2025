const ReportService = require("../services/ReportService");

class ReportController {
  static async createReport(req, res, next) {
    try {
      const result = await ReportService.createReport({
        userID: req.user.userID,
        postID: req.body.postID,
        category: req.body.category,
        message: req.body.message,
        meta: {
          ip: req.ip,
          path: req.originalUrl,
          method: req.method,
          userAgent: req.get("User-Agent"),
        }
      });
      return res.status(201).json({ success: true, reportID: result.id });
    } catch (err) {
      next(err);
    }
  }

  static async editReport(req, res, next) {
    try {
      await ReportService.editReport({
        userID: req.user.userID,
        reportID: req.body.reportID,
        category: req.body.category,
        message: req.body.message,
        meta: {
          ip: req.ip,
          path: req.originalUrl,
        }
      });
      return res.status(200).json({ success: true });
    } catch (err) {
      next(err);
    }
  }

  static async removeReport(req, res, next) {
    try {
      await ReportService.removeReport({
        userID: req.user.userID,
        role: req.user.role,
        reportID: req.body.reportID,
        meta: {
          ip: req.ip,
          path: req.originalUrl,
        }
      });
      return res.status(200).json({ success: true });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = ReportController;
