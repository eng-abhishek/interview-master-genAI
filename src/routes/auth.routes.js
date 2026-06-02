const express = require("express")

const authController = require("../controllers/auth.controller")
const authMiddleware = require("../middleware/auth.middleware")

const authRouter = express.Router()


/*
 * @route  POST api/auth/register
 * @description register new user
 * @access Public
 * 
 */

authRouter.post("/register",authController.registerUserController)


/**
 *  @route POST /api/auth/login
 *  @description user login throw email and password
 *  @access Public
 * 
 */

authRouter.post('/login', authController.loginUserController)

/**
 *  @route POST /api/auth/logout
 *  @description user logout his account and blacklist that token
 *  @access Public
 */

authRouter.get('/logout', authMiddleware, authController.logout)


authRouter.get('/getUser', authMiddleware, authController.getMeController)


module.exports = authRouter;
