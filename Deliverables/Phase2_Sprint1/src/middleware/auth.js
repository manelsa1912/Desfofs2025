const jwt = require('jsonwebtoken');
const tokenBlacklist = require('../utils/tokenBlacklist');


/**
 * Middleware to authenticate a request using a JWT token.
 *
 * @param  {...string} allowedRoles - Optional list of allowed roles.
 * @return {function} - The middleware function.
 *
 * @description
 * This middleware will check that a JWT token is provided in the Authorization header
 * and that it is valid. If `allowedRoles` is provided, the middleware will also check
 * that the role of the user in the token is in the list of allowed roles.
 * If any of these checks fail, it will return a 401 or 403 status code with an error
 * message. Otherwise, it will add the user details to `req.user` and call the next
 * middleware in the stack.
 */
const authenticate = (...allowedRoles) => {
  return async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];

    try {
      const blacklisted = await tokenBlacklist.isBlacklisted(token);
      if (blacklisted) {
        return res.status(401).json({ error: 'Token has been revoked' });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;

      if (allowedRoles.length && !allowedRoles.includes(decoded.role)) {
        return res.status(403).json({ error: 'Access forbidden: insufficient permissions' });
      }

      next();
    } catch (err) {
      console.error('JWT error:', err);
      return res.status(401).json({ error: 'Invalid or expired token' });
    }
  };
};

module.exports = authenticate;
