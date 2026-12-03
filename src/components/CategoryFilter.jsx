/*
  CategoryFilter.jsx — Row of pill buttons, one per category + an "All" button.

  Props:
    categories    string[]  — list of category names derived from the data
    active        string    — the currently selected category (or 'All')
    onSelect      fn        — called with the new category when user clicks

  Design: active button gets the olive accent; inactive buttons are neutral.
  Buttons overflow horizontally on small screens with a scrollable container.
*/

function CategoryFilter({ categories, active, onSelect }) {
  // Build the full list: "All" first, then the unique categories from data
  const allOptions = ['All', ...categories]

  return (
    <div className="flex gap-2 overflow-x-auto pb-1" role="list" aria-label="Category filters">
      {allOptions.map((cat) => {
        const isActive = cat === active

        return (
          <button
            key={cat}
            type="button"
            role="listitem"
            onClick={() => onSelect(cat)}
            className={[
              'shrink-0 px-3 py-1.5 text-sm rounded border transition-colors whitespace-nowrap',
              isActive
                ? 'bg-olive-500 border-olive-500 text-white font-medium'
                : 'bg-white border-stone-300 text-stone-600 hover:border-stone-400 hover:text-stone-800',
            ].join(' ')}
          >
            {cat}
          </button>
        )
      })}
    </div>
  )
}

export default CategoryFilter
