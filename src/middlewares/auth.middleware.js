const jwt = require('jsonwebtoken')
const { UnauthorizedError } = require('../utils/errors.util')

const JWT_SECRET = process.env.JWT_SECRET || 'secret123'

/**
 * Verifies JWT token from Authorization header.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 * @throws {UnauthorizedError} If token is missing or invalid
 */
const authMiddleware = (req, res, next) => {
  const token = req.headers['authorization']
  if (!token) return next(new UnauthorizedError('Missing token'))

  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.userId = decoded.id
    req.userRole = decoded.role
    next()
  } catch (err) {
    next(new UnauthorizedError('Invalid token'))
  }
}

module.exports = authMiddleware