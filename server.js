/*
  server.js — Express backend for Borrowed (MongoDB + cookie-based JWT auth).

  What this file does:
    1. Loads environment variables from .env (PORT, MONGODB_URI, JWT_SECRET).
    2. Connects to local MongoDB using Mongoose and seeds initial items if empty.
    3. Provides registration, login, logout, and /api/auth/me using bcryptjs
       password hashes and JWTs stored in httpOnly cookies (never localStorage).
    4. Enforces authentication and item ownership on protected routes.
*/

import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'

import User from './models/User.js'
import Item from './models/Item.js'
import BorrowRequest from './models/BorrowRequest.js'

const app = express()
const PORT = process.env.PORT || 5000
const MONGODB_URI = process.env.MONGODB_URI
const JWT_SECRET = process.env.JWT_SECRET

const AUTH_COOKIE_NAME = 'borrowed_token'
const isProduction = process.env.NODE_ENV === 'production'
const authCookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: isProduction,
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
}

// --- Middleware ---
app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  }),
)
app.use(express.json())
app.use(cookieParser())

// --- Auth helpers ---

// Never include passwordHash when sending a user object to the frontend
function toSafeUser(user) {
  return {
    _id: user._id,
    displayName: user.displayName,
    email: user.email,
  }
}

function setAuthCookie(res, userId) {
  const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' })
  res.cookie(AUTH_COOKIE_NAME, token, authCookieOptions)
}

function clearAuthCookie(res) {
  res.clearCookie(AUTH_COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProduction,
  })
}

// Middleware that verifies the httpOnly JWT cookie and attaches req.user
async function requireAuth(req, res, next) {
  const token = req.cookies?.[AUTH_COOKIE_NAME]
  if (!token) {
    return res.status(401).json({ message: 'Please log in to continue.' })
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET)
    const user = await User.findById(payload.userId).select('-passwordHash')
    if (!user) {
      return res.status(401).json({ message: 'Session is no longer valid. Please log in again.' })
    }

    req.user = user
    next()
  } catch {
    return res.status(401).json({ message: 'Please log in to continue.' })
  }
}

// --- Auth Routes ---

// POST /api/auth/register — Create a user account with a hashed password
app.post('/api/auth/register', async (req, res) => {
  try {
    const { displayName, email, password } = req.body

    const cleanName = displayName ? String(displayName).trim() : ''
    const cleanEmail = email ? String(email).trim().toLowerCase() : ''
    const rawPassword = password ? String(password) : ''

    if (!cleanName) {
      return res.status(400).json({ message: 'Display name is required.' })
    }
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return res.status(400).json({ message: 'A valid email address is required.' })
    }
    if (rawPassword.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' })
    }

    const existingUser = await User.findOne({ email: cleanEmail })
    if (existingUser) {
      return res.status(409).json({ message: 'An account with this email already exists.' })
    }

    const passwordHash = await bcrypt.hash(rawPassword, 10)
    const newUser = new User({
      displayName: cleanName,
      email: cleanEmail,
      passwordHash,
    })

    const savedUser = await newUser.save()
    setAuthCookie(res, savedUser._id)
    res.status(201).json({ user: toSafeUser(savedUser) })
  } catch (error) {
    console.error('Error during registration:', error)
    res.status(500).json({ message: 'Could not create account.' })
  }
})

// POST /api/auth/login — Verify password hash and set httpOnly cookie
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body

    const cleanEmail = email ? String(email).trim().toLowerCase() : ''
    const rawPassword = password ? String(password) : ''

    if (!cleanEmail || !rawPassword) {
      return res.status(400).json({ message: 'Email and password are required.' })
    }

    const user = await User.findOne({ email: cleanEmail })
    const passwordMatches = user
      ? await bcrypt.compare(rawPassword, user.passwordHash)
      : false

    // Generic error so attackers cannot probe which email exists
    if (!user || !passwordMatches) {
      return res.status(401).json({ message: 'Invalid email or password.' })
    }

    setAuthCookie(res, user._id)
    res.json({ user: toSafeUser(user) })
  } catch (error) {
    console.error('Error during login:', error)
    res.status(500).json({ message: 'Could not log in.' })
  }
})

// POST /api/auth/logout — Clear the authentication cookie
app.post('/api/auth/logout', (req, res) => {
  clearAuthCookie(res)
  res.json({ message: 'Logged out.' })
})

// GET /api/auth/me — Return the currently authenticated user
app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: toSafeUser(req.user) })
})

// --- Item Routes ---

// GET /api/items — Fetch all items from MongoDB (public Discover feed)
app.get('/api/items', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 })
    res.json(items)
  } catch (error) {
    console.error('Error fetching items:', error)
    res.status(500).json({ message: 'Failed to load items from the database.' })
  }
})

// POST /api/items — Save a new item owned by the logged-in user
app.post('/api/items', requireAuth, async (req, res) => {
  try {
    const { name, category, description, imageUrl, available } = req.body

    // ownerId and owner always come from the verified user, never req.body
    const newItem = new Item({
      name,
      category,
      description,
      imageUrl,
      available: available !== undefined ? Boolean(available) : true,
      owner: req.user.displayName,
      ownerId: req.user._id,
    })

    const savedItem = await newItem.save()
    res.status(201).json(savedItem)
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message })
    }
    console.error('Error saving item:', error)
    res.status(500).json({ message: 'Failed to save item to the database.' })
  }
})

// PATCH /api/items/:id — Only the authenticated owner can edit their item
app.patch('/api/items/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID.' })
    }

    const item = await Item.findById(id)
    if (!item) {
      return res.status(404).json({ message: 'Item not found.' })
    }

    if (!item.ownerId || !item.ownerId.equals(req.user._id)) {
      return res.status(403).json({ message: 'You can only edit items you own.' })
    }

    const { name, category, description, imageUrl, available } = req.body
    if (name !== undefined) item.name = name
    if (category !== undefined) item.category = category
    if (description !== undefined) item.description = description
    if (imageUrl !== undefined) item.imageUrl = imageUrl
    if (available !== undefined) item.available = Boolean(available)

    const updatedItem = await item.save()
    res.json(updatedItem)
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message })
    }
    console.error('Error updating item:', error)
    res.status(500).json({ message: 'Failed to update item.' })
  }
})

// DELETE /api/items/:id — Only the authenticated owner can delete their item
app.delete('/api/items/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID.' })
    }

    const item = await Item.findById(id)
    if (!item) {
      return res.status(404).json({ message: 'Item not found.' })
    }

    if (!item.ownerId || !item.ownerId.equals(req.user._id)) {
      return res.status(403).json({ message: 'You can only delete items you own.' })
    }

    await item.deleteOne()
    res.json({ message: 'Item deleted.' })
  } catch (error) {
    console.error('Error deleting item:', error)
    res.status(500).json({ message: 'Failed to delete item.' })
  }
})

// --- Borrow Request Routes ---

// GET /api/requests — Return ONLY requests for items owned by the logged-in user
app.get('/api/requests', requireAuth, async (req, res) => {
  try {
    const ownedItems = await Item.find({ ownerId: req.user._id }).select('_id')
    const ownedItemIds = ownedItems.map((item) => item._id)

    const requests = await BorrowRequest.find({
      itemId: { $in: ownedItemIds },
    }).sort({ createdAt: -1 })

    res.json(requests)
  } catch (error) {
    console.error('Error fetching borrow requests:', error)
    res.status(500).json({ message: 'Failed to load borrow requests.' })
  }
})

// GET /api/requests/mine — Return ONLY requests submitted by the logged-in user
app.get('/api/requests/mine', requireAuth, async (req, res) => {
  try {
    const requests = await BorrowRequest.find({ requesterId: req.user._id })
      .populate('itemId', 'owner available')
      .sort({ createdAt: -1 })
      .lean()

    const formatted = requests.map((reqDoc) => ({
      ...reqDoc,
      itemId: reqDoc.itemId?._id || reqDoc.itemId,
      itemOwner: reqDoc.itemId?.owner || 'Community',
    }))

    res.json(formatted)
  } catch (error) {
    console.error('Error fetching my borrow requests:', error)
    res.status(500).json({ message: 'Failed to load your borrow requests.' })
  }
})

// POST /api/requests — Create a borrow request linked to the logged-in requester
app.post('/api/requests', requireAuth, async (req, res) => {
  try {
    const { itemId, message } = req.body

    if (!itemId || !mongoose.Types.ObjectId.isValid(itemId)) {
      return res.status(400).json({ message: 'A valid item ID is required.' })
    }

    const item = await Item.findById(itemId)
    if (!item) {
      return res.status(404).json({ message: 'Item not found.' })
    }

    if (item.borrowable === false) {
      return res.status(400).json({
        message: 'This item is not available for borrowing.',
      })
    }

    if (!item.ownerId) {
      return res.status(400).json({
        message: 'Community demo items without an owner cannot be requested',
      })
    }

    if (item.ownerId.equals(req.user._id)) {
      return res.status(400).json({ message: 'You cannot request to borrow your own item.' })
    }

    if (!item.available) {
      return res.status(400).json({ message: 'This item is currently unavailable.' })
    }

    const existingAccepted = await BorrowRequest.exists({
      itemId: item._id,
      status: 'Accepted',
    })
    if (existingAccepted) {
      return res.status(400).json({
        message: 'This item already has an accepted borrow request.',
      })
    }

    const existingPending = await BorrowRequest.exists({
      itemId: item._id,
      requesterId: req.user._id,
      status: 'Pending',
    })
    if (existingPending) {
      return res.status(400).json({
        message: 'You already have a pending request for this item.',
      })
    }

    // requesterId and requesterName come from the verified user, never req.body
    const newRequest = new BorrowRequest({
      itemId: item._id,
      itemName: item.name,
      requesterId: req.user._id,
      requesterName: req.user.displayName,
      message: message ? String(message).trim() : '',
      status: 'Pending',
    })

    const savedRequest = await newRequest.save()
    res.status(201).json(savedRequest)
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message })
    }
    console.error('Error saving borrow request:', error)
    res.status(500).json({ message: 'Failed to save borrow request to the database.' })
  }
})

// PATCH /api/requests/:id — Only the authenticated item owner can Accept or Decline
app.patch('/api/requests/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid request ID.' })
    }

    const allowedStatuses = ['Accepted', 'Declined']
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Status must be 'Accepted' or 'Declined'.",
      })
    }

    const borrowRequest = await BorrowRequest.findById(id)
    if (!borrowRequest) {
      return res.status(404).json({ message: 'Borrow request not found.' })
    }

    const item = await Item.findById(borrowRequest.itemId)
    if (!item) {
      return res.status(404).json({ message: 'Related item not found.' })
    }

    // Enforce ownership on the backend: must own the item AND not be the requester
    if (!item.ownerId || !item.ownerId.equals(req.user._id)) {
      return res.status(403).json({
        message: 'Only the item owner can accept or decline this request.',
      })
    }

    if (borrowRequest.requesterId && borrowRequest.requesterId.equals(req.user._id)) {
      return res.status(403).json({
        message: 'You cannot accept or decline your own request.',
      })
    }

    if (borrowRequest.status !== 'Pending') {
      return res.status(400).json({
        message: `This request has already been ${borrowRequest.status.toLowerCase()}.`,
      })
    }

    if (status === 'Declined') {
      const declinedRequest = await BorrowRequest.findOneAndUpdate(
        { _id: id, status: 'Pending' },
        { status: 'Declined' },
        { returnDocument: 'after' },
      )
      if (!declinedRequest) {
        return res.status(400).json({ message: 'Only pending requests can be updated.' })
      }
      return res.json(declinedRequest)
    }

    // Accepting a request must also mark the item unavailable consistently
    const alreadyAccepted = await BorrowRequest.exists({
      itemId: item._id,
      status: 'Accepted',
    })
    if (alreadyAccepted) {
      return res.status(400).json({
        message: 'This item already has an accepted borrow request.',
      })
    }

    const updatedItem = await Item.findOneAndUpdate(
      { _id: item._id, available: true },
      { available: false },
      { returnDocument: 'after' },
    )
    if (!updatedItem) {
      return res.status(400).json({
        message: 'This item is currently unavailable.',
      })
    }

    let acceptedRequest = null
    try {
      acceptedRequest = await BorrowRequest.findOneAndUpdate(
        { _id: id, status: 'Pending' },
        { status: 'Accepted' },
        { returnDocument: 'after' },
      )
      if (!acceptedRequest) {
        await Item.findByIdAndUpdate(item._id, { available: true }).catch(() => {})
        return res.status(400).json({
          message: 'Only pending requests can be accepted.',
        })
      }

      // Automatically decline any other Pending requests for this same item
      await BorrowRequest.updateMany(
        {
          itemId: item._id,
          _id: { $ne: acceptedRequest._id },
          status: 'Pending',
        },
        { status: 'Declined' },
      )

      return res.json(acceptedRequest)
    } catch (updateError) {
      // Standalone MongoDB does not support transactions; roll back prior writes on failure
      if (acceptedRequest) {
        await BorrowRequest.findByIdAndUpdate(acceptedRequest._id, { status: 'Pending' }).catch(() => {})
      }
      await Item.findByIdAndUpdate(item._id, { available: true }).catch(() => {})
      throw updateError
    }
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message })
    }
    console.error('Error updating borrow request:', error)
    res.status(500).json({ message: 'Failed to update borrow request.' })
  }
})

// --- Start server after connecting to MongoDB ---
async function startServer() {
  if (!MONGODB_URI) {
    console.error('Missing MONGODB_URI in environment variables (.env).')
    process.exit(1)
  }
  if (!JWT_SECRET) {
    console.error('Missing JWT_SECRET in environment variables (.env).')
    process.exit(1)
  }

  try {
    await mongoose.connect(MONGODB_URI)
    console.log('Connected to MongoDB.')

    app.listen(PORT, () => {
      console.log(`Backend server running at http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('Could not connect to MongoDB:', error.message)
    process.exit(1)
  }
}

startServer()
