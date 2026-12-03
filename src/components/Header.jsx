/*
  Header.jsx — Top navigation bar with Discover/Requests navigation and account controls.
*/

function Header({
  user,
  authLoading,
  currentPage,
  onNavigate,
  onListItem,
  onOpenAuth,
  onLogout,
}) {
  function navButtonClass(pageName) {
    const isActive = currentPage === pageName
    return [
      'text-sm transition-colors',
      isActive
        ? 'font-medium text-olive-700'
        : 'text-stone-500 hover:text-stone-800',
    ].join(' ')
  }

  return (
    <header className="sticky top-0 z-10 bg-stone-50 border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 min-h-14 py-2 flex flex-wrap items-center justify-between gap-3">

        {/* Wordmark — clicking returns to Discover */}
        <button
          type="button"
          onClick={() => onNavigate('discover')}
          className="text-xl font-semibold tracking-tight text-stone-800 hover:text-stone-900"
        >
          borrowed
        </button>

        {/* Navigation + Account */}
        <nav className="flex flex-wrap items-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={() => onNavigate('discover')}
            className={navButtonClass('discover')}
          >
            Discover
          </button>
          <button
            type="button"
            onClick={() => onNavigate('requests')}
            className={navButtonClass('requests')}
          >
            Requests
          </button>
          {user && (
            <button
              type="button"
              onClick={() => onNavigate('my-requests')}
              className={navButtonClass('my-requests')}
            >
              My Requests
            </button>
          )}
          <button
            type="button"
            onClick={onListItem}
            className="text-sm font-medium px-3 py-1.5 rounded border border-stone-300 text-stone-700 hover:border-olive-500 hover:text-olive-600 transition-colors"
          >
            List an item
          </button>

          {!authLoading && (
            user ? (
              <div className="flex items-center gap-3 pl-2 border-l border-stone-200">
                <span className="text-xs text-stone-600 font-medium">
                  {user.displayName}
                </span>
                <button
                  type="button"
                  onClick={onLogout}
                  className="text-xs text-stone-500 hover:text-stone-800 transition-colors"
                >
                  Log out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 pl-2 border-l border-stone-200">
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="text-sm text-stone-600 hover:text-stone-900 transition-colors"
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth('register')}
                  className="text-sm font-medium px-3 py-1.5 rounded bg-olive-500 text-white hover:bg-olive-600 transition-colors"
                >
                  Register
                </button>
              </div>
            )
          )}
        </nav>

      </div>
    </header>
  )
}

export default Header
