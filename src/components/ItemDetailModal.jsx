/*
  ItemDetailModal.jsx — Overlay panel that shows full item details and lets
  an authenticated non-owner submit a borrow request for an available item.

  Props:
    item             object | null           — the selected item, or null when closed
    user             object | null           — currently logged-in user (or null)
    onClose          fn                      — closes the modal
    onRequireAuth    fn(notice)              — opens the login modal
    onRequestBorrow  async fn(requestData)   — sends POST /api/requests and returns
                                               the saved BorrowRequest document
*/

import { useState, useEffect } from 'react'
import ItemImage from './ItemImage.jsx'

function ItemDetailModal({
  item,
  user,
  hasPendingRequest = false,
  pendingLoading = false,
  onClose,
  onRequireAuth,
  onRequestBorrow,
}) {
  const [showRequestForm, setShowRequestForm]   = useState(false)
  const [message, setMessage]                   = useState('')
  const [submitting, setSubmitting]             = useState(false)
  const [submitError, setSubmitError]           = useState('')
  const [submittedRequest, setSubmittedRequest] = useState(null)

  // Reset form/confirmation state whenever a different item is opened
  useEffect(() => {
    setShowRequestForm(false)
    setMessage('')
    setSubmitting(false)
    setSubmitError('')
    setSubmittedRequest(null)
  }, [item])

  // Close on Escape key press (unless a request is currently saving)
  useEffect(() => {
    if (!item) return

    function handleKey(e) {
      if (e.key === 'Escape' && !submitting) onClose()
    }

    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [item, onClose, submitting])

  if (!item) return null

  const isOwner = Boolean(user && item.ownerId && item.ownerId === user._id)
  const isLegacy = !item.ownerId
  const isBorrowable = item.borrowable !== false

  const statusLabel = !isBorrowable
    ? 'Not borrowable'
    : item.available
      ? 'Available'
      : 'Unavailable'

  const statusClasses =
    isBorrowable && item.available
      ? 'text-olive-700 bg-olive-50 border-olive-200'
      : 'text-stone-500 bg-stone-100 border-stone-200'

  async function handleSubmit(e) {
    e.preventDefault()
    if (submitting || !isBorrowable || isLegacy || hasPendingRequest) return

    setSubmitError('')

    try {
      setSubmitting(true)
      const savedRequest = await onRequestBorrow({
        itemId: item._id || item.id,
        message: message.trim(),
      })
      setSubmittedRequest(savedRequest)
      setShowRequestForm(false)
    } catch (error) {
      setSubmitError(error.message || 'Could not send borrow request. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/50"
      onClick={() => { if (!submitting) onClose() }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        className="relative bg-white border border-stone-200 rounded-lg w-full max-w-sm max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Item image */}
        <div className="aspect-[16/9] bg-stone-100 overflow-hidden">
          <ItemImage
            src={item.imageUrl}
            alt={item.name}
          />
        </div>

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          disabled={submitting}
          aria-label="Close"
          className="absolute top-3 right-3 bg-white/80 hover:bg-white border border-stone-200 rounded p-1 text-stone-500 hover:text-stone-800 transition-colors disabled:opacity-50"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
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

        {/* Details & request flow */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-stone-500 uppercase tracking-wide font-medium">
              {item.category}
            </span>
            <span
              className={[
                'text-xs font-medium px-2 py-0.5 rounded-full border',
                statusClasses,
              ].join(' ')}
            >
              {statusLabel}
            </span>
          </div>

          <h2 className="text-lg font-semibold text-stone-800 mb-1">{item.name}</h2>
          <p className="text-sm text-stone-500 mb-3">
            Listed by {item.owner}
            {isOwner ? ' (You)' : isLegacy ? ' · Community item' : ''}
          </p>

          {submittedRequest ? (
            <div className="border border-olive-200 bg-olive-50 rounded-lg p-4">
              <p className="text-sm font-semibold text-olive-800 mb-1">
                Request sent
              </p>
              <p className="text-sm text-stone-700 mb-2">
                Your borrow request for <span className="font-medium">{submittedRequest.itemName}</span> has been saved.
              </p>
              <div className="text-xs text-stone-600 space-y-1 mb-4">
                <p>Status: <span className="font-medium text-olive-700">{submittedRequest.status}</span></p>
                <p>Requester: {submittedRequest.requesterName}</p>
                {submittedRequest.message && <p>Message: &ldquo;{submittedRequest.message}&rdquo;</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2 text-sm font-medium rounded bg-olive-500 text-white hover:bg-olive-600 transition-colors"
              >
                Done
              </button>
            </div>
          ) : showRequestForm ? (
            <form onSubmit={handleSubmit} noValidate className="border-t border-stone-200 pt-4 space-y-3">
              <p className="text-xs text-stone-500">
                Requesting as <span className="font-medium text-stone-700">{user?.displayName}</span>
              </p>

              <div>
                <label htmlFor="borrowMessage" className="block text-sm font-medium text-stone-700 mb-1">
                  Short message <span className="text-stone-400 font-normal">(optional)</span>
                </label>
                <textarea
                  id="borrowMessage"
                  name="message"
                  rows={2}
                  placeholder="When you need it or how long you'd like to borrow it."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={submitting}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded bg-white text-stone-800 placeholder-stone-400 hover:border-stone-400 focus:border-olive-500 transition-colors resize-none"
                />
              </div>

              {submitError && (
                <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
                  {submitError}
                </p>
              )}

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowRequestForm(false)
                    setSubmitError('')
                  }}
                  disabled={submitting}
                  className="flex-1 py-2 text-sm border border-stone-300 rounded text-stone-600 hover:border-stone-400 hover:text-stone-800 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-2 text-sm font-medium rounded bg-olive-500 text-white hover:bg-olive-600 transition-colors disabled:opacity-50"
                >
                  {submitting ? 'Sending…' : 'Send request'}
                </button>
              </div>
            </form>
          ) : (
            <>
              <p className="text-sm text-stone-700 leading-relaxed mb-5">{item.description}</p>

              {!isBorrowable ? (
                <div className="text-xs text-stone-600 bg-stone-50 border border-stone-200 rounded px-3 py-2.5 space-y-1">
                  <p className="font-medium text-stone-700">Not borrowable</p>
                  {item.borrowabilityReason ? (
                    <p className="text-stone-500">{item.borrowabilityReason}</p>
                  ) : (
                    <p className="text-stone-500">This item is not available for borrowing.</p>
                  )}
                </div>
              ) : isOwner ? (
                <p className="text-xs text-olive-700 bg-olive-50 border border-olive-200 rounded px-3 py-2.5 text-center font-medium">
                  You listed this item
                </p>
              ) : isLegacy ? (
                <p className="text-xs text-stone-500 bg-stone-50 border border-stone-200 rounded px-3 py-2.5 text-center">
                  Community demo items without an owner cannot be requested
                </p>
              ) : !item.available ? (
                <button
                  type="button"
                  disabled
                  className="w-full py-2.5 text-sm font-medium rounded bg-stone-100 text-stone-400 cursor-not-allowed border border-stone-200"
                >
                  Currently unavailable
                </button>
              ) : !user ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    onRequireAuth('Log in to request this item.')
                  }}
                  className="w-full py-2.5 text-sm font-medium rounded border border-stone-300 text-stone-700 hover:border-olive-500 hover:text-olive-600 transition-colors"
                >
                  Log in to request
                </button>
              ) : hasPendingRequest ? (
                <button
                  type="button"
                  disabled
                  className="w-full py-2.5 text-sm font-medium rounded bg-stone-100 text-stone-500 cursor-not-allowed border border-stone-200"
                >
                  Request pending
                </button>
              ) : pendingLoading ? (
                <button
                  type="button"
                  disabled
                  className="w-full py-2.5 text-sm font-medium rounded bg-stone-100 text-stone-400 cursor-not-allowed border border-stone-200"
                >
                  Checking requests…
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowRequestForm(true)}
                  className="w-full py-2.5 text-sm font-medium rounded bg-olive-500 text-white hover:bg-olive-600 transition-colors"
                >
                  Request to borrow
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default ItemDetailModal
