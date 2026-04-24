const TagRepository = require("../repositories/TagRepository");
const AppError = require("../utils/AppError");
const logger = require("../utils/logger");
const { v4: uuidv4 } = require("uuid");

class TagService {
  static async createTag({ name, meta }) {
    const { ip, path, method, userAgent } = meta;

    if (!name) {
      logger.warn("Create tag failed: missing name", { ip, path });
      throw new AppError("Missing required field: name", 400);
    }

    const existing = await TagRepository.findByName(name);
    if (existing) {
      logger.warn("Create tag conflict: name already exists", { name, ip });
      throw new AppError("Tag already exists", 409);
    }

    try {
      const id = await TagRepository.createTag({ name });
      logger.info("Tag created", { id, name, ip, method, userAgent });
      return { id };
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error creating tag", {
        errorID, name, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error creating tag [ref: ${errorID}]`, 500);
    }
  }

  static async editTag({ tagID, name, meta }) {
    const { ip, path } = meta;

    if (!tagID || !name) {
      logger.warn("Edit tag failed: missing fields", { tagID, ip, path });
      throw new AppError("Missing required fields", 400);
    }

    const existing = await TagRepository.findById(tagID);
    if (!existing) {
      logger.warn("Edit tag failed: not found", { tagID, ip });
      throw new AppError("Tag not found", 404);
    }

    try {
      await TagRepository.editTag({ tagID, name });
      logger.info("Tag edited", { tagID, name, ip, path });
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error editing tag", {
        errorID, tagID, name, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error editing tag [ref: ${errorID}]`, 500);
    }
  }

  static async removeTag({ tagID, meta }) {
    const { ip, path } = meta;

    if (!tagID) {
      logger.warn("Remove tag failed: missing tagID", { ip, path });
      throw new AppError("Missing required field: tagID", 400);
    }

    const existing = await TagRepository.findById(tagID);
    if (!existing) {
      logger.warn("Remove tag failed: not found", { tagID, ip });
      throw new AppError("Tag not found", 404);
    }

    try {
      await TagRepository.removeTag(tagID);
      logger.info("Tag removed", { tagID, ip, path });
    } catch (err) {
      const errorID = uuidv4();
      logger.error("Service error removing tag", {
        errorID, tagID, message: err.message, stack: err.stack
      });
      throw new AppError(`Internal error removing tag [ref: ${errorID}]`, 500);
    }
  }
}

module.exports = TagService;
