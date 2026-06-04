const { Router } = require('express')
const auth = require('../middlewares/auth.middleware')
const userController = require('../controllers/user.controller')

const router = Router()

router.get('/profile', auth, userController.getProfile)

module.exports = router