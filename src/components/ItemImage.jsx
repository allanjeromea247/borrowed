/*
  ItemImage.jsx — Renders an item photo or a consistent fallback when
  imageUrl is empty or fails to load.
*/

import { useState, useEffect } from 'react'

function ItemImage({ src, alt, className = 'w-full h-full object-cover', loading }) {
  const [hasError, setHasError] = useState(false)

  // Reset error state whenever a different image URL is passed in
  useEffect(() => {
    setHasError(false)
  }, [src])

  const trimmedSrc = src ? src.trim() : ''

  if (!trimmedSrc || hasError) {
    return (
      <div
        role="img"
        aria-label={alt || 'No photo available'}
        className="w-full h-full bg-stone-100 text-stone-400 flex items-center justify-center text-xs"
      >
        No photo
      </div>
    )
  }

  return (
    <img
      src={trimmedSrc}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => setHasError(true)}
    />
  )
}

export default ItemImage
