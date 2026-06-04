const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const User = require('../models/User.model')
const { UnauthorizedError, ConflictError } = require('../utils/errors.util')

const JWT_SECRET = process.env.JWT_SECRET || 'secret123'

/**
 * Registers a new user.
 * @param {Object} data - Registration data
 * @param {string} data.name
 * @param {string} data.email
 * @param {string} data.password
 * @param {string} data.role
 * @returns {Promise<Object>} Created user object
 * @throws {ConflictError} If email already exists
 */
const register = async (data) => {
  const existing = await User.findOne({ email: data.email })
  if (existing) throw new ConflictError('Email already registered')

  const hash = await bcrypt.hash(data.password, 12)
  const user = await User.create({ ...data, password: hash })
  return { _id: user._id, name: user.name, email: user.email, role: user.role }
}

/**
 * Authenticates a user and returns a JWT.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{user: Object, token: string}>}
 * @throws {UnauthorizedError} If credentials are invalid
 */
const login = async (email, password) => {
  const user = await User.findOne({ email })
  if (!user) throw new UnauthorizedError('Invalid credentials')

  const isValid = await bcrypt.compare(password, user.password)
  if (!isValid) throw new UnauthorizedError('Invalid credentials')

  const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '12h' })
  return { token, user: { name: user.name, email: user.email, role: user.role } }
}

module.exports = { register, login }