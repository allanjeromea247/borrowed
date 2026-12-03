/*
  seed.js — One-off idempotent script to seed verified demo items from
  seeditems.js into local MongoDB without dropping or overwriting existing items.

  Usage:
    node seed.js
*/

import 'dotenv/config'
import fs from 'node:fs'
import vm from 'node:vm'
import mongoose from 'mongoose'

import Item from './models/Item.js'

const NO_IMAGE_RATIO = 0.05

function loadSeedItems() {
  const raw = fs.readFileSync('seeditems.js', 'utf8')
  const sandbox = {}
  vm.runInNewContext(raw.replace(/^(const|let)\s+/gm, 'var '), sandbox)
  return Object.values(sandbox).filter(Array.isArray).flat()
}

async function verifyImageUrl(url) {
  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
  }

  for (const method of ['HEAD', 'GET']) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 10000)

    try {
      const response = await fetch(url, {
        method,
        headers,
        redirect: 'follow',
        signal: controller.signal,
      })
      const contentType = (response.headers.get('content-type') || '').toLowerCase()

      if (method === 'GET' && response.body) {
        await response.body.cancel().catch(() => {})
      }
      clearTimeout(timer)

      if (response.ok && contentType.startsWith('image/')) {
        return { ok: true, status: response.status, contentType, method }
      }

      if (method === 'HEAD' && [400, 403, 405, 501].includes(response.status)) {
        continue
      }

      return {
        ok: false,
        reason: `HTTP ${response.status} (${contentType || 'no content-type'})`,
      }
    } catch (error) {
      clearTimeout(timer)
      if (method === 'HEAD') continue
      return {
        ok: false,
        reason: error.name === 'AbortError' ? 'Timeout (10s)' : error.message,
      }
    }
  }

  return { ok: false, reason: 'Verification failed' }
}

async function verifyAllUrls(itemsWithUrls) {
  const verified = []
  const rejected = []
  const concurrency = 8

  for (let i = 0; i < itemsWithUrls.length; i += concurrency) {
    const chunk = itemsWithUrls.slice(i, i + concurrency)
    const results = await Promise.all(
      chunk.map(async (item) => {
        const check = await verifyImageUrl(item.imageUrl.trim())
        return { item, check }
      }),
    )

    for (const { item, check } of results) {
      if (check.ok) {
        verified.push(item)
      } else {
        rejected.push({ name: item.name, imageUrl: item.imageUrl, reason: check.reason })
      }
    }
  }

  return { verified, rejected }
}

async function runSeed() {
  const mongoUri = process.env.MONGODB_URI
  if (!mongoUri) {
    console.error('Missing MONGODB_URI in .env')
    process.exit(1)
  }

  const allSeedItems = loadSeedItems()
  const itemsWithUrls = allSeedItems.filter((item) => item.imageUrl && item.imageUrl.trim() !== '')
  const itemsWithoutUrls = allSeedItems.filter((item) => !item.imageUrl || item.imageUrl.trim() === '')

  console.log(`Checking ${itemsWithUrls.length} candidate image URLs...`)
  const { verified, rejected } = await verifyAllUrls(itemsWithUrls)

  // Keep no-image records near 5% of the final seeded set
  const noImageCount = Math.round((verified.length * NO_IMAGE_RATIO) / (1 - NO_IMAGE_RATIO))
  const selectedNoImage = itemsWithoutUrls.slice(0, noImageCount)
  const selectedItems = [...verified, ...selectedNoImage]

  await mongoose.connect(mongoUri)
  console.log('Connected to MongoDB.')

  try {
    // Check existing item names so we never duplicate or overwrite user-created records
    const existingDocs = await Item.find()
      .select('name ownerId borrowable borrowabilityReason')
      .lean()
    const existingByName = new Map(
      existingDocs.map((doc) => [doc.name.trim().toLowerCase(), doc]),
    )

    const toInsert = []
    let skippedCount = 0
    let updatedExistingCount = 0

    for (const item of selectedItems) {
      const normalizedName = item.name.trim().toLowerCase()
      const nextBorrowable =
        item.borrowable !== undefined ? Boolean(item.borrowable) : true
      const nextReason = item.borrowabilityReason
        ? item.borrowabilityReason.trim()
        : ''

      const existing = existingByName.get(normalizedName)
      if (existing) {
        // Update borrowability fields ONLY on existing unowned community seed records
        if (
          existing.ownerId === null &&
          (existing.borrowable !== nextBorrowable ||
            (existing.borrowabilityReason || '') !== nextReason)
        ) {
          await Item.updateOne(
            { _id: existing._id, ownerId: null },
            {
              $set: {
                borrowable: nextBorrowable,
                borrowabilityReason: nextReason,
              },
            },
          )
          updatedExistingCount += 1
        }
        skippedCount += 1
        continue
      }

      existingByName.set(normalizedName, { name: item.name.trim(), ownerId: null })
      toInsert.push({
        name: item.name.trim(),
        category: item.category === 'Outdoor' ? 'Outdoors' : item.category.trim(),
        description: item.description.trim(),
        imageUrl: item.imageUrl ? item.imageUrl.trim() : '',
        available: Boolean(item.available),
        owner: item.owner ? item.owner.trim() : 'Community',
        ownerId: null,
        borrowable: nextBorrowable,
        borrowabilityReason: nextReason,
      })
    }

    if (toInsert.length > 0) {
      await Item.insertMany(toInsert)
    }

    const totalInDb = await Item.countDocuments()

    console.log(
      JSON.stringify(
        {
          urlsChecked: itemsWithUrls.length,
          urlsVerified: verified.length,
          urlsRejected: rejected.length,
          selectedImageItems: verified.length,
          selectedNoImageItems: selectedNoImage.length,
          insertedCount: toInsert.length,
          updatedExistingCount,
          skippedExistingCount: skippedCount,
          totalItemsInDb: totalInDb,
          rejectedItems: rejected,
        },
        null,
        2,
      ),
    )
  } finally {
    await mongoose.disconnect()
  }
}

runSeed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
