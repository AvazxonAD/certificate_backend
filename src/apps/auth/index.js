const express = require("express");
const { AuthController } = require("./controller");
const { AuthSchema } = require("./schema");
const { AuthService } = require("./service");
const { validator } = require("../../middleware/validator");

const router = express.Router();

// Public routes
router.post("/login", validator(AuthController.login, AuthSchema.loginSchema()));

// Protected routes (authentication required)
router.use(AuthService.authenticateMiddleware);

// User routes
router.get("/profile", AuthController.getProfile);
router.get("/verify-token", AuthController.verifyToken);

// Admin routes
router.use(AuthService.adminRequired);
router.post("/register", validator(AuthController.register, AuthSchema.registerSchema()));
router.get("/users", validator(AuthController.getAllUsers, AuthSchema.getUsersSchema()));
router.put("/users/:id", validator(AuthController.updateUser, AuthSchema.updateUserSchema()));
router.delete("/users/:id", validator(AuthController.deleteUser, AuthSchema.deleteUserSchema()));

module.exports = router;
