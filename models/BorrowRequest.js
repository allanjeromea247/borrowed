/*
  models/BorrowRequest.js — Mongoose schema and model for a borrow request.

  Fields stored in MongoDB:
    itemId         ObjectId reference to the Item being requested
    itemName       Name of the item at the time of the request
    requesterId    ObjectId reference to the User making the request (null for legacy rows)
    requesterName  Display name shown for the requester
    message        Optional short note from the requester
    status         Current state of the request ('Pending', 'Accepted', 'Declined')
    createdAt      Automatically added by { timestamps: true }
*/

import mongoose from 'mongoose'

const borrowRequestSchema = new mongoose.Schema(
  {
    itemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Item',
      required: [true, 'Item ID is required'],
    },
    itemName: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
    },
    requesterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    requesterName: {
      type: String,
      required: [true, 'Display name is required'],
      trim: true,
    },
    message: {
      type: String,
      default: '',
      trim: true,
    },
    status: {
      type: String,
      default: 'Pending',
      enum: ['Pending', 'Accepted', 'Declined'],
    },
  },
  {
    timestamps: true,
  },
)

const BorrowRequest = mongoose.model('BorrowRequest', borrowRequestSchema)

export default BorrowRequest
