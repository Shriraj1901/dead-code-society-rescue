const authService = require('../services/auth.service')

/**
 * Handles user registration.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
const register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body)
    res.status(201).json({ success: true, user })
  } catch (err) {
    next(err)
  }
}

/**
 * Handles user login.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
const login = async (req, res, next) => {
  try {
    const result = await authService.login(req.body.email, req.body.password)
    res.json(result)
  } catch (err) {
    next(err)
  }
}

module.exports = { register, login }