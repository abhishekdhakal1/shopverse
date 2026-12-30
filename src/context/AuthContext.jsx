import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)

const USERS_KEY = 'astraverse_users'
const SESSION_KEY = 'astraverse_session'

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Restore the active session (if any) on first load.
  useEffect(() => {
    const session = readJSON(SESSION_KEY, null)
    setUser(session)
    setLoading(false)
  }, [])

  const signup = ({ name, email, password }) => {
    const users = readJSON(USERS_KEY, [])
    const normalizedEmail = email.trim().toLowerCase()

    if (users.some((u) => u.email === normalizedEmail)) {
      throw new Error('An account with this email already exists.')
    }

    const newUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      password, // NOTE: demo-only mock auth, never store plaintext passwords in production
      createdAt: new Date().toISOString(),
    }

    writeJSON(USERS_KEY, [...users, newUser])

    const { password: _password, ...publicUser } = newUser
    writeJSON(SESSION_KEY, publicUser)
    setUser(publicUser)
    return publicUser
  }

  const login = ({ email, password }) => {
    const users = readJSON(USERS_KEY, [])
    const normalizedEmail = email.trim().toLowerCase()
    const match = users.find(
      (u) => u.email === normalizedEmail && u.password === password,
    )

    if (!match) {
      throw new Error('Invalid email or password.')
    }

    const { password: _password, ...publicUser } = match
    writeJSON(SESSION_KEY, publicUser)
    setUser(publicUser)
    return publicUser
  }

  const logout = () => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      loading,
      signup,
      login,
      logout,
    }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
