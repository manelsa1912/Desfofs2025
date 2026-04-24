const CommentRepository = require("../repositories/CommentRepository");
const PostService       = require("../services/PostService");
const logger            = require("../utils/logger");
const AppError          = require("../utils/AppError");
const { v4: uuidv4 }    = require("uuid");

class CommentService {
  static async createComment({ userID, postID, message, meta }) {
    const { ip, path, method, userAgent } = meta;

    // Validations
    if (!userID || !postID || !message) {
      logger.warn("Create comment failed: missing fields", { userID, postID, ip, path, method });
      throw new AppError("Missing required fields", 400);
    }

    // Business rule
    const post = await PostService.findById(postID);
    if (!post) {
      logger.warn("Create comment failed: post not found", { postID, ip, path });
      throw new AppError("Post not found", 404);
    }

    // Persistence
    try {
      const id = await CommentRepository.createComment({ userID, postID, message });
      logger.info("Comment created", { id, userID, postID, ip, path, userAgent });
      return { id };
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error creating comment", {
        errorID, userID, postID, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error creating comment [ref: ${errorID}]`, 500);
    }
  }

  static async editComment({ userID, commentID, message, meta }) {
    const { ip, path } = meta;

    // Validations
    if (!commentID || !message) {
      logger.warn("Edit comment failed: missing fields", { commentID, ip, path });
      throw new AppError("Missing required fields", 400);
    }

    // Ownership
    const comment = await CommentRepository.findById(commentID);
    if (comment.user_id !== userID) {
      logger.warn("Edit comment forbidden", { commentID, userID, ip });
      throw new AppError("Forbidden: cannot edit others' comments", 403);
    }

    // Persistence
    try {
      await CommentRepository.editComment({ commentID, message });
      logger.info("Comment edited", { commentID, userID, ip, path });
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error editing comment", {
        errorID, commentID, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error editing comment [ref: ${errorID}]`, 500);
    }
  }

  static async removeComment({ userID, role, commentID, meta }) {
    const { ip, path } = meta;

    // Validation
    if (!commentID) {
      logger.warn("Remove comment failed: missing fields", { commentID, ip, path });
      throw new AppError("Missing required fields", 400);
    }

    // Authorization
    const comment = await CommentRepository.findById(commentID);
    if (comment.user_id !== userID && role !== "ADMIN") {
      logger.warn("Remove comment forbidden", { commentID, userID, role, ip });
      throw new AppError("Forbidden: you don't have permission", 403);
    }

    // Persistence
    try {
      await CommentRepository.delete(commentID);
      logger.info("Comment removed", { commentID, userID, ip, path });
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error removing comment", {
        errorID, commentID, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error removing comment [ref: ${errorID}]`, 500);
    }
  }
}

module.exports = CommentService;
