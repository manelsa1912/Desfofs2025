const logger = require('../utils/logger');
const { v4: uuidv4 } = require('uuid');

/**
 * Express error handler middleware.
 * Logs error details and sends a safe response to the client.
 *
 * @param {Error} err - The error that occurred.
 * @param {Request} req - The request object.
 * @param {Response} res - The response object.
 * @param {Function} next - The next middleware function.
 */
module.exports = (err, req, res, next) => {
  const errorID = uuidv4(); // Referência única para investigação

  logger.error('Unhandled error occurred', {
    errorID,
    message: err.message,
    stack: err.stack,
    path: req.originalUrl,
    method: req.method,
    userID: req.user?.userID || 'Guest',
    ip: req.ip,
    userAgent: req.get('User-Agent')
  });

  // Resposta segura para o cliente
  res.status(500).json({
    error: err.message,
    reference: errorID // Referência interna para suporte
  });
};
