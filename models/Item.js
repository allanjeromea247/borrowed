/*
  models/Item.js — Mongoose schema and model for a borrowable item.

  Matches the item fields used by the React frontend:
    name, category, description, available, imageUrl, owner, ownerId

  ownerId links to the User who listed the item. Existing seed/legacy items
  have ownerId: null so they remain visible without inventing fake owners.
*/

import mongoose from 'mongoose'

const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    imageUrl: {
      type: String,
      default: '',
      trim: true,
    },
    available: {
      type: Boolean,
      default: true,
    },
    owner: {
      type: String,
      default: 'Community',
      trim: true,
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    borrowable: {
      type: Boolean,
      default: true,
    },
    borrowabilityReason: {
      type: String,
      default: '',
      trim: true,
    },
  },
  {
    timestamps: true,
  },
)

const Item = mongoose.model('Item', itemSchema)

export default Item
