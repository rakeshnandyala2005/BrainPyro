// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     phone: { type: String, required: true },
//     email: { type: String, required: true, unique: true },
//     password: { type: String, required: true },
//     role: { type: String, enum: ["student", "admin"], default: "student" },
//     resetPasswordToken: String,
//     resetPasswordExpire: Date,
//   },
//   { timestamps: true }
// );

// const User = mongoose.model("User", userSchema);
// export default User;


import { pool } from '../config/database.js';
import bcrypt from 'bcrypt';

class User {
  // Create new user
  static async create({ name, phone, email, password, role = 'student' }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.execute(
      `INSERT INTO users (name, phone, email, password, role) 
       VALUES (?, ?, ?, ?, ?)`,
      [name, phone, email, hashedPassword, role]
    );
    return this.findById(result.insertId);
  }
  
  // Find user by ID
  static async findById(id) {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }
  
  // Find user by email
  static async findByEmail(email) {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  }
  
  // Update user
  static async update(id, updates) {
    const fields = [];
    const values = [];
    
    for (const [key, value] of Object.entries(updates)) {
      if (value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    }
    
    if (fields.length === 0) return this.findById(id);
    
    values.push(id);
    
    await pool.execute(
      `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    
    return this.findById(id);
  }
  
  // Set reset password token
  static async setResetToken(id, token, expiresAt) {
    await pool.execute(
      'UPDATE users SET reset_password_token = ?, reset_password_expire = ? WHERE id = ?',
      [token, expiresAt, id]
    );
  }
  
  // Find by reset token
  static async findByResetToken(token) {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE reset_password_token = ? AND reset_password_expire > NOW()',
      [token]
    );
    return rows[0] || null;
  }
  
  // Clear reset token
  static async clearResetToken(id) {
    await pool.execute(
      'UPDATE users SET reset_password_token = NULL, reset_password_expire = NULL WHERE id = ?',
      [id]
    );
  }
}

export default User;