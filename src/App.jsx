import { useState, useEffect } from 'react'

import Header from './components/Header.jsx'
import AuthModal from './components/AuthModal.jsx'
import DiscoverPage from './pages/DiscoverPage.jsx'
import RequestsPage from './pages/RequestsPage.jsx'
import MyRequestsPage from './pages/MyRequestsPage.jsx'

/*
  App.jsx — Root component.

  Checks the current httpOnly cookie session via GET /api/auth/me on load so
  login state survives page navigation and browser refreshes without using
  localStorage or sessionStorage.
*/
function App() {
  const [user, setUser]                 = useState(null)
  const [authLoading, setAuthLoading]   = useState(true)
  const [authModal, setAuthModal]       = useState(null) // { mode, notice }
  const [currentPage, setCurrentPage]   = useState('discover')
  const [openListForm, setOpenListForm] = useState(false)

  useEffect(() => {
    async function loadSession() {
      try {
        const response = await fetch('/api/auth/me', {
          credentials: 'include',
        })

        // 401 is normal for a signed-out visitor — treat quietly without logging an error
        if (response.status === 401) {
          setUser(null)
          return
        }

        if (!response.ok) {
          throw new Error(`Session check failed with status ${response.status}`)
        }

        const data = await response.json()
        setUser(data.user)
      } catch (error) {
        console.error('Could not verify session:', error)
        setUser(null)
      } finally {
        setAuthLoading(false)
      }
    }

    loadSession()
  }, [])

  function handleOpenAuth(mode = 'login', notice = '') {
    setAuthModal({ mode, notice })
  }

  function handleAuthSuccess(loggedInUser) {
    setUser(loggedInUser)
    setAuthModal(null)
  }

  async function handleLogout() {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      })
    } finally {
      setUser(null)
      if (currentPage === 'my-requests') {
        setCurrentPage('discover')
      }
    }
  }

  function handleListItemClick() {
    if (!user) {
      handleOpenAuth('login', 'Log in to list an item.')
      return
    }
    setCurrentPage('discover')
    setOpenListForm(true)
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <Header
        user={user}
        authLoading={authLoading}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onListItem={handleListItemClick}
        onOpenAuth={(mode) => handleOpenAuth(mode)}
        onLogout={handleLogout}
      />

      {currentPage === 'discover' ? (
        <DiscoverPage
          user={user}
          openListForm={openListForm}
          onListFormHandled={() => setOpenListForm(false)}
          onRequireAuth={(notice) => handleOpenAuth('login', notice)}
        />
      ) : currentPage === 'my-requests' ? (
        <MyRequestsPage
          user={user}
          authLoading={authLoading}
          onBrowseItems={() => setCurrentPage('discover')}
          onRequireAuth={(notice) => handleOpenAuth('login', notice)}
        />
      ) : (
        <RequestsPage
          user={user}
          authLoading={authLoading}
          onBrowseItems={() => setCurrentPage('discover')}
          onRequireAuth={(notice) => handleOpenAuth('login', notice)}
        />
      )}

      {authModal && (
        <AuthModal
          initialMode={authModal.mode}
          notice={authModal.notice}
          onSuccess={handleAuthSuccess}
          onClose={() => setAuthModal(null)}
        />
      )}
    </div>
  )
}

export default App
