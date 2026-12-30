import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AlertCircle, Lock, Mail } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import AuthCard from '../components/common/AuthCard'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname || '/dashboard'

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  const validate = () => {
    const next = {}
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!EMAIL_REGEX.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.password) next.password = 'Password is required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleChange = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormError('')
    if (!validate()) return

    try {
      login(form)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setFormError(err.message)
    }
  }

  return (
    <AuthCard title="Welcome back" subtitle="Log in to access your dashboard and orders.">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {formError && (
          <p className="flex items-center gap-2 rounded-lg bg-sale-50 px-3 py-2 text-sm text-sale-500">
            <AlertCircle size={16} /> {formError}
          </p>
        )}

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-ink">
            Email
          </label>
          <div className="flex items-center gap-2 rounded-lg border border-primary-100 px-3 py-2.5">
            <Mail size={16} className="text-ink-muted" />
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={handleChange('email')}
              placeholder="you@example.com"
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
          {errors.email && <p className="mt-1 text-xs text-sale-400">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium text-ink">
            Password
          </label>
          <div className="flex items-center gap-2 rounded-lg border border-primary-100 px-3 py-2.5">
            <Lock size={16} className="text-ink-muted" />
            <input
              id="password"
              type="password"
              value={form.password}
              onChange={handleChange('password')}
              placeholder="••••••••"
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
          {errors.password && <p className="mt-1 text-xs text-sale-400">{errors.password}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-primary-600"
        >
          Log In
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-muted">
        Don&apos;t have an account?{' '}
        <Link to="/signup" className="font-semibold text-primary-500 hover:underline">
          Sign up
        </Link>
      </p>
    </AuthCard>
  )
}
