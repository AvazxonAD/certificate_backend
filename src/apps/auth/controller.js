const { AuthService } = require("./service");

class AuthController {
  static async login(req, res, next) {
    try {
      const { username, password } = req.body;
      const result = await AuthService.login({ username, password });

      res.status(200).json({
        success: true,
        message: "Login muvaffaqiyatli",
        data: result,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || "Login xatosi",
      });
    }
  }

  static async register(req, res, next) {
    try {
      const result = await AuthService.register(req.body);

      res.status(201).json({
        success: true,
        message: "Foydalanuvchi muvaffaqiyatli yaratildi",
        data: result,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || "Register xatosi",
      });
    }
  }

  static async getProfile(req, res, next) {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const user = await AuthService.getUserById({ id: userId });

      res.status(200).json({
        success: true,
        data: user,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || "Profile olishda xato",
      });
    }
  }

  static async getAllUsers(req, res, next) {
    try {
      const { limit, offset } = req.query;
      const users = await AuthService.getAllUsers({ limit, offset });

      res.status(200).json({
        success: true,
        data: users,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || "Foydalanuvchilarni olishda xato",
      });
    }
  }

  static async updateUser(req, res, next) {
    try {
      const { id } = req.params;
      const updatedUser = await AuthService.updateUser({ id, ...req.body });

      res.status(200).json({
        success: true,
        message: "Foydalanuvchi yangilandi",
        data: updatedUser,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || "Foydalanuvchini yangilashda xato",
      });
    }
  }

  static async deleteUser(req, res, next) {
    try {
      const { id } = req.params;
      await AuthService.deleteUser({ id });

      res.status(200).json({
        success: true,
        message: "Foydalanuvchi o'chirildi",
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || "Foydalanuvchini o'chirishda xato",
      });
    }
  }

  static async verifyToken(req, res, next) {
    try {
      const token = req.headers.authorization?.replace("Bearer ", "");
      if (!token) {
        return res.status(401).json({
          success: false,
          message: "Token topilmadi",
        });
      }

      const decoded = await AuthService.verifyToken({ token });

      res.status(200).json({
        success: true,
        message: "Token yaroqli",
        data: decoded,
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error.message || "Token yaroqsiz",
      });
    }
  }
}

module.exports = { AuthController };
