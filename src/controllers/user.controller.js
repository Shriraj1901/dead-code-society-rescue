const userService = require('../services/user.service')

/**
 * Returns the authenticated user's profile.
 */
const getProfile = async (req, res, next) => {
  try {
    const user = await userService.getProfile(req.userId)
    res.json(user)
  } catch (err) {
    next(err)
  }
}

module.exports = { getProfile }