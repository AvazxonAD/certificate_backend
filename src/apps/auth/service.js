const jwt = require('jsonwebtoken');
const { UserDB } = require('./db');

class AuthService {
  static async login(data) {
    try {
      const { username, password } = data;
      
      const user = await UserDB.findByUsername(username);
      if (!user) {
        throw new Error('Foydalanuvchi topilmadi');
      }

      if (!user.is_active) {
        throw new Error('Foydalanuvchi bloklangan');
      }

      const isPasswordValid = await UserDB.verifyPassword(password, user.password);
      if (!isPasswordValid) {
        throw new Error('Noto\'g\'ri parol');
      }

      const token = this.generateToken({
        id: user.id,
        username: user.username,
        fio: user.fio,
        is_admin: user.is_admin
      });

      const userInfo = {
        id: user.id,
        username: user.username,
        fio: user.fio,
        is_admin: user.is_admin,
        is_active: user.is_active,
        created_at: user.created_at
      };

      return {
        token,
        user: userInfo
      };
    } catch (error) {
      console.error('Login xatosi:', error.message);
      throw error;
    }
  }

  static async register(data) {
    try {
      const existingUser = await UserDB.findByUsername(data.username);
      if (existingUser) {
        throw new Error('Bu username allaqachon mavjud');
      }

      const newUser = await UserDB.create(data);
      return newUser;
    } catch (error) {
      console.error('Register xatosi:', error.message);
      throw error;
    }
  }

  static async getUserById(data) {
    try {
      const { id } = data;
      const user = await UserDB.findById(id);
      if (!user) {
        throw new Error('Foydalanuvchi topilmadi');
      }

      return {
        id: user.id,
        username: user.username,
        fio: user.fio,
        is_admin: user.is_admin,
        is_active: user.is_active,
        created_at: user.created_at,
        updated_at: user.updated_at
      };
    } catch (error) {
      console.error('Get user xatosi:', error.message);
      throw error;
    }
  }

  static async getAllUsers(data) {
    try {
      const { limit = 50, offset = 0 } = data;
      const users = await UserDB.getAllUsers(limit, offset);
      return users;
    } catch (error) {
      console.error('Get all users xatosi:', error.message);
      throw error;
    }
  }

  static async updateUser(data) {
    try {
      const { id, ...updateData } = data;
      
      const existingUser = await UserDB.findById(id);
      if (!existingUser) {
        throw new Error('Foydalanuvchi topilmadi');
      }

      if (updateData.username) {
        const usernameExists = await UserDB.findByUsername(updateData.username);
        if (usernameExists && usernameExists.id !== parseInt(id)) {
          throw new Error('Bu username allaqachon mavjud');
        }
      }

      const updatedUser = await UserDB.updateById(id, updateData);
      return updatedUser;
    } catch (error) {
      console.error('Update user xatosi:', error.message);
      throw error;
    }
  }

  static async deleteUser(data) {
    try {
      const { id } = data;
      const user = await UserDB.findById(id);
      if (!user) {
        throw new Error('Foydalanuvchi topilmadi');
      }

      await UserDB.deleteById(id);
      return true;
    } catch (error) {
      console.error('Delete user xatosi:', error.message);
      throw error;
    }
  }

  static generateToken(payload) {
    try {
      const secret = process.env.JWT_SECRET || 'default-secret-key';
      const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
      
      return jwt.sign(payload, secret, { expiresIn });
    } catch (error) {
      console.error('Token yaratish xatosi:', error.message);
      throw new Error('Token yaratilmadi');
    }
  }

  static async verifyToken(data) {
    try {
      const { token } = data;
      const secret = process.env.JWT_SECRET || 'default-secret-key';
      const decoded = jwt.verify(token, secret);
      
      const user = await UserDB.findById(decoded.id);
      if (!user || !user.is_active) {
        throw new Error('Token yaroqsiz');
      }

      return {
        id: user.id,
        username: user.username,
        fio: user.fio,
        is_admin: user.is_admin
      };
    } catch (error) {
      console.error('Token tekshirish xatosi:', error.message);
      throw new Error('Token yaroqsiz');
    }
  }

  static async authenticateMiddleware(req, res, next) {
    try {
      const token = req.headers.authorization?.replace('Bearer ', '');
      if (!token) {
        return res.status(401).json({
          success: false,
          message: 'Token topilmadi'
        });
      }

      const decoded = await AuthService.verifyToken({ token });
      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: error.message || 'Unauthorized'
      });
    }
  }

  static adminRequired(req, res, next) {
    try {
      if (!req.user || !req.user.is_admin) {
        return res.status(403).json({
          success: false,
          message: 'Admin huquqi talab qilinadi'
        });
      }
      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Server xatosi'
      });
    }
  }
}

module.exports = { AuthService };