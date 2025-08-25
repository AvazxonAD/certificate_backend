const { db } = require('../../db/index');
const bcrypt = require('bcryptjs');

class UserDB {
  static async findByUsername(username) {
    try {
      const result = await db.query(
        'SELECT * FROM users WHERE username = $1',
        [username]
      );
      return result[0] || null;
    } catch (error) {
      console.error('Error finding user by username:', error.message);
      throw error;
    }
  }

  static async findById(id) {
    try {
      const result = await db.query(
        'SELECT * FROM users WHERE id = $1',
        [id]
      );
      return result[0] || null;
    } catch (error) {
      console.error('Error finding user by id:', error.message);
      throw error;
    }
  }

  static async create(userData) {
    try {
      const { username, password, fio, is_admin = false } = userData;
      const hashedPassword = await bcrypt.hash(password, 10);
      
      const result = await db.query(
        `INSERT INTO users (username, password, fio, is_admin, is_active) 
         VALUES ($1, $2, $3, $4, $5) 
         RETURNING id, username, fio, is_admin, is_active, created_at`,
        [username, hashedPassword, fio, is_admin, true]
      );
      
      return result[0];
    } catch (error) {
      console.error('Error creating user:', error.message);
      throw error;
    }
  }

  static async updateById(id, updateData) {
    try {
      const updateFields = [];
      const values = [];
      let paramCount = 1;

      Object.keys(updateData).forEach(key => {
        if (updateData[key] !== undefined) {
          updateFields.push(`${key} = $${paramCount}`);
          values.push(updateData[key]);
          paramCount++;
        }
      });

      if (updateFields.length === 0) {
        throw new Error('No fields to update');
      }

      values.push(new Date().toISOString());
      updateFields.push(`updated_at = $${paramCount}`);
      paramCount++;

      values.push(id);

      const result = await db.query(
        `UPDATE users SET ${updateFields.join(', ')} 
         WHERE id = $${paramCount}
         RETURNING id, username, fio, is_admin, is_active, updated_at`,
        values
      );

      return result[0] || null;
    } catch (error) {
      console.error('Error updating user:', error.message);
      throw error;
    }
  }

  static async getAllUsers(limit = 50, offset = 0) {
    try {
      const result = await db.query(
        `SELECT id, username, fio, is_admin, is_active, created_at, updated_at 
         FROM users 
         ORDER BY created_at DESC 
         LIMIT $1 OFFSET $2`,
        [limit, offset]
      );
      return result;
    } catch (error) {
      console.error('Error getting all users:', error.message);
      throw error;
    }
  }

  static async verifyPassword(plainPassword, hashedPassword) {
    try {
      return await bcrypt.compare(plainPassword, hashedPassword);
    } catch (error) {
      console.error('Error verifying password:', error.message);
      throw error;
    }
  }

  static async deleteById(id) {
    try {
      const result = await db.query(
        'DELETE FROM users WHERE id = $1 RETURNING id',
        [id]
      );
      return result[0] || null;
    } catch (error) {
      console.error('Error deleting user:', error.message);
      throw error;
    }
  }
}

module.exports = { UserDB };