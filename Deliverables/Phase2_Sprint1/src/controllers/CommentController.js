const CommentService = require("../services/CommentService");

class CommentController {
  static async createComment(req, res, next) {
    try {
      const result = await CommentService.createComment({
        userID: req.user.userID,
        postID: req.body.postID,
        message: req.body.message,
        meta: {
          ip: req.ip,
          path: req.originalUrl,
          method: req.method,
          userAgent: req.get("User-Agent"),
        }
      });
      return res.status(201).json({ success: true, commentID: result.id });
    } catch (err) {
      next(err);
    }
  }

  static async editComment(req, res, next) {
    try {
      await CommentService.editComment({
        userID: req.user.userID,
        commentID: req.body.commentID,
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

  static async removeComment(req, res, next) {
    try {
      await CommentService.removeComment({
        userID: req.user.userID,
        role: req.user.role,
        commentID: req.body.commentID,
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

module.exports = CommentController;
