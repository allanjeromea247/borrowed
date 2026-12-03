/*
  SearchBar.jsx — Controlled text input for filtering items by name.

  Props:
    value       string  — current search text (controlled by parent state)
    onChange    fn      — called with the new value every time the user types

  Why controlled?  The parent (DiscoverPage) owns the search state so it
  can apply the same filter to the item list.  This component is kept
  deliberately simple — just the input, no debounce needed for 12 items.
*/

function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full max-w-md">

      {/* Magnifier icon — inline SVG, no icon library needed */}
      <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-stone-400">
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
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </span>

      <input
        type="search"
        placeholder="Search items…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-stone-300 rounded text-stone-800 placeholder-stone-400 hover:border-stone-400 focus:border-olive-500 transition-colors"
      />
    </div>
  )
}

export default SearchBar
