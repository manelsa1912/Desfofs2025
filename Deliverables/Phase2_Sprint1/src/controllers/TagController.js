const TagService = require("../services/TagService");

class TagController {
  static async createTag(req, res, next) {
    try {
      const result = await TagService.createTag({
        name: req.body.name,
        meta: {
          ip: req.ip,
          path: req.originalUrl,
          method: req.method,
          userAgent: req.get("User-Agent"),
        }
      });
      return res.status(201).json({ success: true, tagID: result.id });
    } catch (err) {
      next(err);
    }
  }

  static async editTag(req, res, next) {
    try {
      await TagService.editTag({
        tagID: req.body.tagID,
        name: req.body.name,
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

  static async removeTag(req, res, next) {
    try {
      await TagService.removeTag({
        tagID: req.body.tagID,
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

module.exports = TagController;
