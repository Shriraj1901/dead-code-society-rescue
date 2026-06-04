const User = require('../models/User.model')
const { NotFoundError } = require('../utils/errors.util')

/**
 * Returns a user profile by ID.
 * @param {string} userId
 * @returns {Promise<Object>}
 * @throws {NotFoundError} If user not found
 */
const getProfile = async (userId) => {
  const user = await User.findById(userId).select('-password')
  if (!user) throw new NotFoundError('User not found')
  return user
}

module.exports = { getProfile }