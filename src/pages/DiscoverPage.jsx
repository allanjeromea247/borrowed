/*
  DiscoverPage.jsx — The main page of the Borrowed app.

  Loads items from MongoDB via GET /api/items, supports live search and
  category filtering, lets logged-in users list new items, and lets
  logged-in non-owners submit borrow requests.
*/

import { useState, useEffect, useMemo } from 'react'

import SearchBar from '../components/SearchBar.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import ItemCard from '../components/ItemCard.jsx'
import ItemDetailModal from '../components/ItemDetailModal.jsx'
import ListItemForm from '../components/ListItemForm.jsx'

function DiscoverPage({
  user,
  openListForm,
  onListFormHandled,
  onRequireAuth,
}) {
  // --- State ---
  const [allItems, setAllItems]             = useState([])
  const [loading, setLoading]               = useState(true)
  const [loadError, setLoadError]           = useState('')

  const [searchQuery, setSearchQuery]       = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedItem, setSelectedItem]     = useState(null)
  const [showListForm, setShowListForm]     = useState(false)

  const [pendingItemIds, setPendingItemIds]   = useState([])
  const [requestsLoading, setRequestsLoading] = useState(false)
  const [requestsError, setRequestsError]     = useState('')

  // Open the List Item modal when triggered from the shared Header
  useEffect(() => {
    if (openListForm) {
      setShowListForm(true)
      onListFormHandled()
    }
  }, [openListForm, onListFormHandled])

  // --- Load items from MongoDB via Express API ---
  async function fetchItems() {
    try {
      setLoading(true)
      setLoadError('')

      const response = await fetch('/api/items', {
        credentials: 'include',
      })
      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data.message || 'Could not load items from the server.')
      }

      const data = await response.json()
      setAllItems(data)
    } catch (error) {
      setLoadError(
        error.message || 'Could not reach the backend server. Make sure it is running.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchItems()
  }, [])

  // --- Load the signed-in user's Pending request itemIds ---
  async function fetchMyPendingRequests() {
    if (!user) {
      setPendingItemIds([])
      setRequestsLoading(false)
      setRequestsError('')
      return
    }

    try {
      setRequestsLoading(true)
      setRequestsError('')

      const response = await fetch('/api/requests/mine', {
        credentials: 'include',
      })
      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data.message || 'Could not load your pending requests.')
      }

      const data = await response.json()
      const pendingIds = data
        .filter((req) => req.status === 'Pending')
        .map((req) => String(req.itemId?._id || req.itemId))
      setPendingItemIds(pendingIds)
    } catch (error) {
      setRequestsError(
        error.message || 'Could not check your pending requests.',
      )
    } finally {
      setRequestsLoading(false)
    }
  }

  useEffect(() => {
    fetchMyPendingRequests()
  }, [user?._id])

  // --- Derived values ---
  const categories = useMemo(
    () => [...new Set(allItems.map((item) => item.category))].sort(),
    [allItems],
  )

  const filteredItems = useMemo(() => {
    return allItems
      .filter((item) => {
        if (activeCategory !== 'All') return item.category === activeCategory
        return true
      })
      .filter((item) => {
        const query = searchQuery.trim().toLowerCase()
        if (!query) return true
        return item.name.toLowerCase().includes(query)
      })
  }, [allItems, searchQuery, activeCategory])

  // --- Handlers ---
  function handleSearchChange(value) {
    setSearchQuery(value)
  }

  function handleCategorySelect(category) {
    setActiveCategory(category)
  }

  function handleViewItem(item) {
    setSelectedItem(item)
  }

  function handleCloseModal() {
    setSelectedItem(null)
  }

  function handleCloseForm() {
    setShowListForm(false)
  }

  async function handleAddItem(newItem) {
    const response = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(newItem),
    })

    if (!response.ok) {
      const data = await response.json().catch(() => ({}))
      throw new Error(data.message || 'Failed to save item.')
    }

    const savedItem = await response.json()
    setAllItems((prev) => [savedItem, ...prev])
    setShowListForm(false)
  }

  async function handleRequestBorrow(requestData) {
    const response = await fetch('/api/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(requestData),
    })

    if (!response.ok) {
      const data = await response.json().catch(() => ({}))
      // Refresh items and pending requests in case state changed on the server
      fetchItems()
      fetchMyPendingRequests()
      throw new Error(data.message || 'Failed to submit borrow request.')
    }

    const savedRequest = await response.json()
    const requestedItemId = String(savedRequest.itemId?._id || savedRequest.itemId)
    if (savedRequest.status === 'Pending') {
      setPendingItemIds((prev) =>
        prev.includes(requestedItemId) ? prev : [...prev, requestedItemId],
      )
    }
    return savedRequest
  }

  // --- Render ---
  return (
    <>
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">

        {/* Page heading */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-stone-800 mb-1">
            Discover items
          </h1>
          <p className="text-sm text-stone-500">
            Browse things your community is happy to lend.
          </p>
        </div>

        {/* Search + filter toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <SearchBar value={searchQuery} onChange={handleSearchChange} />
          <div className="sm:flex-1">
            <CategoryFilter
              categories={categories}
              active={activeCategory}
              onSelect={handleCategorySelect}
            />
          </div>
        </div>

        {/* Error banner if signed-in user's pending requests failed to load */}
        {user && requestsError && (
          <div className="mb-6 px-4 py-3 flex flex-wrap items-center justify-between gap-3 border border-red-200 rounded-lg bg-red-50">
            <p className="text-xs text-red-700">{requestsError}</p>
            <button
              type="button"
              onClick={fetchMyPendingRequests}
              className="px-3 py-1 text-xs font-medium rounded border border-red-300 bg-white text-red-700 hover:border-red-400 transition-colors"
            >
              Try again
            </button>
          </div>
        )}

        {/* Loading, error, or item grid */}
        {loading ? (
          <div className="py-20 text-center border border-stone-200 rounded-lg bg-white">
            <p className="text-sm text-stone-500">Loading items…</p>
          </div>
        ) : loadError ? (
          <div className="py-16 px-4 text-center border border-red-200 rounded-lg bg-red-50">
            <p className="text-sm text-red-700 mb-3">{loadError}</p>
            <button
              type="button"
              onClick={fetchItems}
              className="px-4 py-1.5 text-sm font-medium rounded border border-red-300 bg-white text-red-700 hover:border-red-400 transition-colors"
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs text-stone-400 mb-4">
              {filteredItems.length === 0
                ? 'No items match your search.'
                : `${filteredItems.length} item${filteredItems.length !== 1 ? 's' : ''} found`}
            </p>

            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredItems.map((item) => (
                  <ItemCard
                    key={item._id || item.id}
                    item={item}
                    currentUserId={user?._id}
                    onView={handleViewItem}
                  />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center border border-dashed border-stone-200 rounded-lg">
                <p className="text-stone-500 text-sm">
                  No items found for &ldquo;{searchQuery}&rdquo;
                  {activeCategory !== 'All' && ` in ${activeCategory}`}.
                </p>
                <button
                  type="button"
                  onClick={() => { setSearchQuery(''); setActiveCategory('All') }}
                  className="mt-3 text-sm text-olive-600 hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </>
        )}

      </main>

      {/* Item detail modal */}
      {(() => {
        const activeSelectedItem = selectedItem
          ? allItems.find((i) => i._id === selectedItem._id) || selectedItem
          : null
        const hasPendingRequest = Boolean(
          activeSelectedItem &&
            pendingItemIds.includes(String(activeSelectedItem._id || activeSelectedItem.id)),
        )

        return (
          <ItemDetailModal
            item={activeSelectedItem}
            user={user}
            hasPendingRequest={hasPendingRequest}
            pendingLoading={requestsLoading}
            onClose={handleCloseModal}
            onRequireAuth={onRequireAuth}
            onRequestBorrow={handleRequestBorrow}
          />
        )
      })()}

      {/* List-an-item form modal */}
      {showListForm && (
        <ListItemForm onSubmit={handleAddItem} onCancel={handleCloseForm} />
      )}
    </>
  )
}

export default DiscoverPage
