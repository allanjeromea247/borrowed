/*
  ItemCard.jsx — Displays a single borrowable item.

  Props:
    item           object  — item document from MongoDB
    currentUserId  string  — logged-in user's _id (optional)
    onView         fn      — called when the user clicks "View details"
*/

import ItemImage from './ItemImage.jsx'

function ItemCard({ item, currentUserId, onView }) {
  const isOwner = Boolean(currentUserId && item.ownerId && item.ownerId === currentUserId)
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

  return (
    <article className="bg-white border border-stone-200 rounded-lg overflow-hidden hover:border-stone-400 transition-colors flex flex-col">

      {/* Item image */}
      <div className="aspect-[4/3] overflow-hidden bg-stone-100">
        <ItemImage
          src={item.imageUrl}
          alt={item.name}
          loading="lazy"
        />
      </div>

      {/* Card body */}
      <div className="p-4 flex flex-col flex-1">

        {/* Category + availability/borrowability row */}
        <div className="flex items-center justify-between mb-2">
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

        {/* Item name */}
        <h3 className="text-base font-semibold text-stone-800 leading-snug mb-1">
          {item.name}
        </h3>

        {/* Owner + ownership indicator */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <p className="text-xs text-stone-500">
            Listed by {item.owner}
            {isLegacy ? ' · Community item' : ''}
          </p>
          {isOwner && (
            <span className="shrink-0 text-xs font-medium text-olive-700 bg-olive-50 border border-olive-200 px-2 py-0.5 rounded">
              Your item
            </span>
          )}
        </div>

        {/* Action — spacer pushes button to the bottom of the card */}
        <div className="mt-auto">
          <button
            type="button"
            onClick={() => onView(item)}
            className="w-full py-2 text-sm font-medium rounded border border-stone-300 text-stone-700 hover:border-olive-500 hover:text-olive-600 transition-colors"
          >
            View details
          </button>
        </div>

      </div>
    </article>
  )
}

export default ItemCard
