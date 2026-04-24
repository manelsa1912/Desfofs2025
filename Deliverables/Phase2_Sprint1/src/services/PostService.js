const PostRepository = require("../repositories/PostRepository");
const logger         = require("../utils/logger");
const AppError       = require("../utils/AppError");
const { v4: uuidv4 } = require("uuid");

class PostService {
  static async createPost({ userID, imageURL, caption, meta }) {
    const { ip, path, method, userAgent } = meta;
    // Validations
    if (!userID || !imageURL || !caption) {
      logger.warn("Create post failed: missing fields", { userID, ip, path, method });
      throw new AppError("Missing required fields", 400);
    }
    // Business
    try {
      const id = await PostRepository.createPost({ userID, imageURL, caption });
      logger.info("Post created", { id, userID, ip, path, userAgent });
      return { id };
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error creating post", {
        errorID, userID, imageURL, caption: err.message, stack: err.stack
      });
      throw new AppError(`Internal error creating post [ref: ${errorID}]`, 500);
    }
  }

  static async editPost({ userID, postID, imageURL, caption, meta }) {
    const { ip, path } = meta;
    // Validations
    if (!postID || !imageURL || !caption) {
      logger.warn("Edit post failed: missing fields", { postID, userID, ip, path });
      throw new AppError("Missing required fields", 400);
    }
    // Ownership
    const existing = await PostRepository.findById(postID);
    if (!existing) {
      logger.warn("Edit post failed: not found", { postID, ip, path });
      throw new AppError("Post not found", 404);
    }
    if (existing.user_id !== userID) {
      logger.warn("Edit post forbidden", { postID, userID, ip });
      throw new AppError("Forbidden: cannot edit others' posts", 403);
    }
    // Persistence
    try {
      await PostRepository.editPost({ postID, userID, imageURL, caption });
      logger.info("Post edited", { postID, userID, ip, path });
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error editing post", {
        errorID, postID, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error editing post [ref: ${errorID}]`, 500);
    }
  }

  static async removePost({ userID, role, postID, meta }) {
    const { ip, path } = meta;
    // Validation
    if (!postID) {
      logger.warn("Remove post failed: missing fields", { postID, ip, path });
      throw new AppError("Missing required fields", 400);
    }
    // Existence + Authorization
    const existing = await PostRepository.findById(postID);
    if (!existing) {
      logger.warn("Remove post failed: not found", { postID, ip, path });
      throw new AppError("Post not found", 404);
    }
    if (existing.user_id !== userID && role !== "ADMIN") {
      logger.warn("Remove post forbidden", { postID, userID, role, ip });
      throw new AppError("Forbidden: you don't have permission", 403);
    }
    // Persistence
    try {
      await PostRepository.removePost(postID);
      logger.info("Post removed", { postID, userID, ip, path });
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error removing post", {
        errorID, postID, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error removing post [ref: ${errorID}]`, 500);
    }
  }

  static async findById({ postID, meta }) {
    const { ip, path } = meta;
    if (!postID) {
      logger.warn("Find post failed: missing fields", { ip, path });
      throw new AppError("Missing required fields", 400);
    }
    try {
      const post = await PostRepository.findById(postID);
      if (!post) {
        logger.warn("Find post failed: not found", { postID, ip, path });
        throw new AppError("Post not found", 404);
      }
      logger.info("Post retrieved", { postID, ip, path });
      return post;
    } catch (err) {
      if (err instanceof AppError) throw err;
      const errorID = uuidv4();
      logger.error("Service error finding post", {
        errorID, postID, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error finding post [ref: ${errorID}]`, 500);
    }
  }
}

module.exports = PostService;
