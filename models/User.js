/*
  models/User.js — Mongoose schema and model for a Borrowed user account.

  Fields stored in MongoDB:
    displayName   Public name shown on items and borrow requests
    email         Unique login email (stored lowercase)
    passwordHash  Bcrypt password hash — NEVER store or return plaintext passwords
*/

import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    displayName: {
      type: String,
      required: [true, 'Display name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: [true, 'Password hash is required'],
    },
  },
  {
    timestamps: true,
  },
)

const User = mongoose.model('User', userSchema)

export default User
