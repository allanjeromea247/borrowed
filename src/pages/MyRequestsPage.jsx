/*
  MyRequestsPage.jsx — Displays borrowing requests submitted by the currently
  logged-in user (fetched from GET /api/requests/mine).
*/

import { useState, useEffect } from 'react'

function formatDate(dateString) {
  if (!dateString) return 'Unknown date'
  return new Date(dateString).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function statusBadgeClass(status) {
  if (status === 'Accepted') {
    return 'text-olive-700 bg-olive-50 border-olive-200'
  }
  if (status === 'Declined') {
    return 'text-stone-500 bg-stone-100 border-stone-200'
  }
  return 'text-stone-700 bg-stone-50 border-stone-300'
}

function MyRequestsPage({ user, authLoading, onBrowseItems, onRequireAuth }) {
  const [requests, setRequests] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')

  async function fetchMyRequests() {
    if (!user) {
      setRequests([])
      setLoading(false)
      setError('')
      return
    }

    try {
      setLoading(true)
      setError('')

      const response = await fetch('/api/requests/mine', {
        credentials: 'include',
      })
      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data.message || 'Could not load your borrow requests.')
      }

      const data = await response.json()
      setRequests(data)
    } catch (err) {
      setError(
        err.message || 'Could not reach the backend server. Make sure it is running.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (authLoading) return
    fetchMyRequests()
  }, [user?._id, authLoading])

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">

      {/* Page heading */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-stone-800 mb-1">
          My requests
        </h1>
        <p className="text-sm text-stone-500">
          Track the status of borrowing requests you have sent.
        </p>
      </div>

      {authLoading ? (
        <div className="py-20 text-center border border-stone-200 rounded-lg bg-white">
          <p className="text-sm text-stone-500">Checking your account…</p>
        </div>
      ) : !user ? (
        <div className="py-20 px-4 text-center border border-stone-200 rounded-lg bg-white">
          <p className="text-sm font-medium text-stone-700 mb-1">
            Log in to view your requests
          </p>
          <p className="text-sm text-stone-500 mb-4">
            Sign in to check whether your borrowing requests are Pending, Accepted, or Declined.
          </p>
          <button
            type="button"
            onClick={() => onRequireAuth('Log in to view your requests.')}
            className="px-4 py-2 text-sm font-medium rounded bg-olive-500 text-white hover:bg-olive-600 transition-colors"
          >
            Log in
          </button>
        </div>
      ) : loading ? (
        <div className="py-20 text-center border border-stone-200 rounded-lg bg-white">
          <p className="text-sm text-stone-500">Loading your requests…</p>
        </div>
      ) : error ? (
        <div className="py-16 px-4 text-center border border-red-200 rounded-lg bg-red-50">
          <p className="text-sm text-red-700 mb-3">{error}</p>
          <button
            type="button"
            onClick={fetchMyRequests}
            className="px-4 py-1.5 text-sm font-medium rounded border border-red-300 bg-white text-red-700 hover:border-red-400 transition-colors"
          >
            Try again
          </button>
        </div>
      ) : requests.length === 0 ? (
        <div className="py-20 px-4 text-center border border-dashed border-stone-200 rounded-lg bg-white">
          <p className="text-sm font-medium text-stone-700 mb-1">
            You haven&rsquo;t requested any items yet
          </p>
          <p className="text-sm text-stone-500 mb-4">
            Open an available item on Discover to send a borrowing request.
          </p>
          <button
            type="button"
            onClick={onBrowseItems}
            className="px-4 py-2 text-sm font-medium rounded border border-stone-300 text-stone-700 hover:border-olive-500 hover:text-olive-600 transition-colors"
          >
            Browse items
          </button>
        </div>
      ) : (
        <>
          <p className="text-xs text-stone-400 mb-4">
            {requests.length} request{requests.length !== 1 ? 's' : ''}
          </p>

          <div className="space-y-4">
            {requests.map((request) => (
              <article
                key={request._id}
                className="bg-white border border-stone-200 rounded-lg p-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h2 className="text-base font-semibold text-stone-800">
                      {request.itemName}
                    </h2>
                    <p className="text-sm text-stone-500">
                      Item owner: <span className="text-stone-700 font-medium">{request.itemOwner}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3 self-start">
                    <span className="text-xs text-stone-400">
                      {formatDate(request.createdAt)}
                    </span>
                    <span
                      className={[
                        'text-xs font-medium px-2.5 py-0.5 rounded-full border',
                        statusBadgeClass(request.status),
                      ].join(' ')}
                    >
                      {request.status}
                    </span>
                  </div>
                </div>

                {request.message ? (
                  <p className="text-sm text-stone-700 bg-stone-50 border border-stone-200 rounded px-3 py-2">
                    {request.message}
                  </p>
                ) : (
                  <p className="text-xs text-stone-400">
                    No message included.
                  </p>
                )}
              </article>
            ))}
          </div>
        </>
      )}

    </main>
  )
}

export default MyRequestsPage
