const PostService = require("../services/PostService");

class PostController {
  static async createPost(req, res, next) {
    try {
      const result = await PostService.createPost({
        userID: req.user.userID,
        imageURL: req.body.imageURL,
        caption: req.body.caption,
        meta: {
          ip: req.ip,
          path: req.originalUrl,
          method: req.method,
          userAgent: req.get("User-Agent"),
        }
      });
      return res.status(201).json({ success: true, postID: result.id });
    } catch (err) {
      next(err);
    }
  }

  static async editPost(req, res, next) {
    try {
      await PostService.editPost({
        userID: req.user.userID,
        postID: req.body.postID,
        imageURL: req.body.imageURL,
        caption: req.body.caption,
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

  static async removePost(req, res, next) {
    try {
      await PostService.removePost({
        userID: req.user.userID,
        role: req.user.role,
        postID: req.body.postID,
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

  static async findById(req, res, next) {
    try {
      const post = await PostService.findById({
        postID: req.params.postID,
        meta: { ip: req.ip, path: req.originalUrl }
      });
      return res.status(200).json(post);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = PostController;
