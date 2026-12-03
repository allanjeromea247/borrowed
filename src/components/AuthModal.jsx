/*
  AuthModal.jsx — Login and Registration modal.

  Uses cookie-based authentication (/api/auth/login and /api/auth/register).
  The JWT is stored by the browser in an httpOnly cookie set by Express —
  nothing is saved in localStorage or sessionStorage.
*/

import { useState, useEffect } from 'react'

function AuthModal({ initialMode = 'login', notice = '', onSuccess, onClose }) {
  const [mode, setMode]               = useState(initialMode)
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail]             = useState('')
  const [password, setPassword]       = useState('')
  const [error, setError]             = useState('')
  const [submitting, setSubmitting]   = useState(false)

  useEffect(() => {
    setMode(initialMode)
    setError('')
  }, [initialMode])

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape' && !submitting) onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose, submitting])

  function switchMode(nextMode) {
    if (submitting) return
    setMode(nextMode)
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (submitting) return

    setError('')
    const cleanEmail = email.trim()

    if (mode === 'register' && !displayName.trim()) {
      setError('Please enter your display name.')
      return
    }
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }
    if (mode === 'register' && password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (mode === 'login' && !password) {
      setError('Please enter your password.')
      return
    }

    const endpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login'
    const payload =
      mode === 'register'
        ? { displayName: displayName.trim(), email: cleanEmail, password }
        : { email: cleanEmail, password }

    try {
      setSubmitting(true)
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      })

      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed.')
      }

      onSuccess(data.user)
    } catch (err) {
      setError(err.message || 'Could not reach the server. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const labelClass = 'block text-sm font-medium text-stone-700 mb-1'
  const inputClass =
    'w-full px-3 py-2 text-sm border border-stone-300 rounded bg-white text-stone-800 placeholder-stone-400 hover:border-stone-400 focus:border-olive-500 transition-colors'

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 bg-stone-900/50 overflow-y-auto"
      onClick={() => { if (!submitting) onClose() }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={mode === 'register' ? 'Create account' : 'Log in'}
        className="relative bg-white border border-stone-200 rounded-lg w-full max-w-sm"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200">
          <h2 className="text-base font-semibold text-stone-800">
            {mode === 'register' ? 'Create an account' : 'Log in to Borrowed'}
          </h2>
          <button
            type="button"
            onClick={onClose}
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

        <form onSubmit={handleSubmit} noValidate className="p-5 space-y-4">
          {notice && (
            <p className="text-xs text-stone-600 bg-stone-50 border border-stone-200 rounded px-3 py-2">
              {notice}
            </p>
          )}

          {mode === 'register' && (
            <div>
              <label htmlFor="authDisplayName" className={labelClass}>
                Display name
              </label>
              <input
                id="authDisplayName"
                type="text"
                placeholder="e.g. Priya S."
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                disabled={submitting}
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label htmlFor="authEmail" className={labelClass}>
              Email
            </label>
            <input
              id="authEmail"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitting}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="authPassword" className={labelClass}>
              Password
            </label>
            <input
              id="authPassword"
              type="password"
              placeholder={mode === 'register' ? 'At least 6 characters' : 'Enter your password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting}
              className={inputClass}
            />
          </div>

          {error && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 text-sm font-medium rounded bg-olive-500 text-white hover:bg-olive-600 transition-colors disabled:opacity-50"
          >
            {submitting
              ? mode === 'register'
                ? 'Creating account…'
                : 'Logging in…'
              : mode === 'register'
                ? 'Create account'
                : 'Log in'}
          </button>

          <p className="text-xs text-stone-500 text-center pt-1">
            {mode === 'register' ? (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="text-olive-600 font-medium hover:underline"
                >
                  Log in
                </button>
              </>
            ) : (
              <>
                New to Borrowed?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('register')}
                  className="text-olive-600 font-medium hover:underline"
                >
                  Create an account
                </button>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  )
}

export default AuthModal
