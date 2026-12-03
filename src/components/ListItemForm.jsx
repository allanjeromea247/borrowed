/*
  ListItemForm.jsx — Modal form for listing a new item.

  Props:
    onSubmit   async fn(newItem) — sends the new item to the backend API and
                                   updates the Discover list when saved.
    onCancel   fn                — called when the user clicks Cancel or the backdrop.

  State owned here (not in the parent) because it is local to this form:
    fields      — the controlled field values
    errors      — validation error messages keyed by field name
    submitting  — disables buttons while the POST request is in flight
    submitError — error message shown if saving to MongoDB fails
*/

import { useState, useEffect } from 'react'

// Fixed set of categories matching the sample data.
// When a user types a new category name the list stays open for future
// discovery; we keep the select simple here so mentors can follow the code.
const CATEGORY_OPTIONS = [
  'Electronics',
  'Games',
  'Outdoors',
  'Sports',
  'Study',
  'Tools',
  'Other',
]

// Blank starting state for the controlled form fields
const EMPTY_FIELDS = {
  name: '',
  category: '',
  description: '',
  imageUrl: '',
  available: true,   // default: item is available to borrow
}

function ListItemForm({ onSubmit, onCancel }) {
  const [fields, setFields]           = useState(EMPTY_FIELDS)
  const [errors, setErrors]           = useState({})
  const [submitting, setSubmitting]   = useState(false)
  const [submitError, setSubmitError] = useState('')

  // Close on Escape key — same pattern as ItemDetailModal
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape' && !submitting) onCancel()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onCancel, submitting])

  // --- Generic field change handler ---
  // Works for <input>, <select>, and <textarea>.
  // For checkboxes we read e.target.checked instead of e.target.value.
  function handleChange(e) {
    const { name, type, value, checked } = e.target
    setFields((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    // Clear the error for this field as soon as the user starts fixing it
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  // --- Validation ---
  // Returns an errors object.  Empty object = all valid.
  function validate() {
    const e = {}
    if (!fields.name.trim())        e.name = 'Item name is required.'
    if (!fields.category)           e.category = 'Please choose a category.'
    if (!fields.description.trim()) e.description = 'Description is required.'
    if (!fields.imageUrl.trim()) {
      e.imageUrl = 'Image URL is required.'
    } else if (!fields.imageUrl.startsWith('http')) {
      e.imageUrl = 'Please enter a full URL starting with http.'
    }
    return e
  }

  // --- Submit handler ---
  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitError('')

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return   // stop here and let the user fix the form
    }

    // Build the item payload. MongoDB sets `_id`, and the backend sets
    // `ownerId` and `owner` from the authenticated user's session cookie.
    const newItem = {
      name: fields.name.trim(),
      category: fields.category,
      description: fields.description.trim(),
      imageUrl: fields.imageUrl.trim(),
      available: fields.available,
    }

    try {
      setSubmitting(true)
      await onSubmit(newItem)
    } catch (error) {
      setSubmitError(error.message || 'Could not save item. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  // --- Shared input / label class strings ---
  const labelClass = 'block text-sm font-medium text-stone-700 mb-1'
  const inputClass = (fieldName) =>
    [
      'w-full px-3 py-2 text-sm border rounded bg-white text-stone-800 placeholder-stone-400',
      'hover:border-stone-400 focus:border-olive-500 transition-colors',
      errors[fieldName] ? 'border-red-400' : 'border-stone-300',
    ].join(' ')

  // --- Render ---
  return (
    // Backdrop — click closes the form (unless currently saving)
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 bg-stone-900/50 overflow-y-auto"
      onClick={() => { if (!submitting) onCancel() }}
    >
      {/* Panel — stop propagation so clicks inside don't trigger backdrop */}
      <div
        className="relative bg-white border border-stone-200 rounded-lg w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200">
          <h2 className="text-base font-semibold text-stone-800">List an item</h2>
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            aria-label="Close"
            className="text-stone-400 hover:text-stone-700 transition-colors disabled:opacity-50"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Form body */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="p-5 flex flex-col gap-4">

            {/* Item name */}
            <div>
              <label htmlFor="name" className={labelClass}>
                Item name <span className="text-red-400">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="e.g. Portable Speaker"
                value={fields.name}
                onChange={handleChange}
                className={inputClass('name')}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500">{errors.name}</p>
              )}
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className={labelClass}>
                Category <span className="text-red-400">*</span>
              </label>
              <select
                id="category"
                name="category"
                value={fields.category}
                onChange={handleChange}
                className={inputClass('category')}
              >
                <option value="" disabled>Select a category…</option>
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-xs text-red-500">{errors.category}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className={labelClass}>
                Description <span className="text-red-400">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                rows={3}
                placeholder="Describe the item — condition, what's included, any notes."
                value={fields.description}
                onChange={handleChange}
                className={inputClass('description') + ' resize-none'}
              />
              {errors.description && (
                <p className="mt-1 text-xs text-red-500">{errors.description}</p>
              )}
            </div>

            {/* Image URL */}
            <div>
              <label htmlFor="imageUrl" className={labelClass}>
                Image URL <span className="text-red-400">*</span>
              </label>
              <input
                id="imageUrl"
                name="imageUrl"
                type="url"
                placeholder="https://images.unsplash.com/…"
                value={fields.imageUrl}
                onChange={handleChange}
                className={inputClass('imageUrl')}
              />
              {errors.imageUrl && (
                <p className="mt-1 text-xs text-red-500">{errors.imageUrl}</p>
              )}
              <p className="mt-1 text-xs text-stone-400">
                Paste any public image link. Unsplash works well.
              </p>
            </div>

            {/* Availability */}
            <div>
              <span className={labelClass}>Availability</span>
              <div className="flex gap-4 mt-1">
                <label className="flex items-center gap-2 text-sm text-stone-700 cursor-pointer">
                  <input
                    type="radio"
                    name="available"
                    value="true"
                    checked={fields.available === true}
                    onChange={() =>
                      setFields((prev) => ({ ...prev, available: true }))
                    }
                    className="accent-olive-500"
                  />
                  Available now
                </label>
                <label className="flex items-center gap-2 text-sm text-stone-700 cursor-pointer">
                  <input
                    type="radio"
                    name="available"
                    value="false"
                    checked={fields.available === false}
                    onChange={() =>
                      setFields((prev) => ({ ...prev, available: false }))
                    }
                    className="accent-olive-500"
                  />
                  Not available yet
                </label>
              </div>
            </div>

            {/* Server / network error message if saving fails */}
            {submitError && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
                {submitError}
              </p>
            )}

          </div>

          {/* Footer buttons */}
          <div className="flex justify-end gap-3 px-5 pb-5">
            <button
              type="button"
              onClick={onCancel}
              disabled={submitting}
              className="px-4 py-2 text-sm border border-stone-300 rounded text-stone-600 hover:border-stone-400 hover:text-stone-800 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 text-sm font-medium rounded bg-olive-500 text-white hover:bg-olive-600 transition-colors disabled:opacity-50"
            >
              {submitting ? 'Saving…' : 'Add item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ListItemForm
