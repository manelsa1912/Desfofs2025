const UserService = require("../services/UserService");

class UserController {
  static async createUser(req, res, next) {
    try {
      const result = await UserService.createUser({
        username: req.body.username,
        email: req.body.email,
        password: req.body.password,
        role: req.body.role,
        meta: {
          ip: req.ip,
          path: req.originalUrl,
          method: req.method,
          userAgent: req.get("User-Agent"),
        }
      });
      return res.status(201).json({ success: true, userID: result.id });
    } catch (err) {
      next(err);
    }
  }

  static async editUser(req, res, next) {
    try {
      await UserService.editUser({
        userID: req.user.userID,
        username: req.body.username,
        email: req.body.email,
        password: req.body.password,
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

  static async changeUserRole(req, res, next) {
    try {
      await UserService.changeUserRole({
        requesterRole: req.user.role,
        username: req.body.username,
        newRole: req.body.role,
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

  static async removeUser(req, res, next) {
    try {
      await UserService.removeUser({
        targetUserID: req.body.userID,
        requester: { userID: req.user.userID, role: req.user.role },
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

module.exports = UserController;
