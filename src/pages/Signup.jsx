import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AlertCircle, Lock, Mail, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import AuthCard from '../components/common/AuthCard'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Full name is required.'
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!EMAIL_REGEX.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.password) next.password = 'Password is required.'
    else if (form.password.length < 6) next.password = 'Password must be at least 6 characters.'
    if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords do not match.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleChange = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormError('')
    if (!validate()) return

    try {
      signup(form)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setFormError(err.message)
    }
  }

  return (
    <AuthCard title="Create your account" subtitle="Join AstraVerse for a smarter shopping experience.">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {formError && (
          <p className="flex items-center gap-2 rounded-lg bg-sale-50 px-3 py-2 text-sm text-sale-500">
            <AlertCircle size={16} /> {formError}
          </p>
        )}

        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-ink">
            Full Name
          </label>
          <div className="flex items-center gap-2 rounded-lg border border-primary-100 px-3 py-2.5">
            <User size={16} className="text-ink-muted" />
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={handleChange('name')}
              placeholder="Jane Doe"
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
          {errors.name && <p className="mt-1 text-xs text-sale-400">{errors.name}</p>}
        </div>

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
              placeholder="At least 6 characters"
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
          {errors.password && <p className="mt-1 text-xs text-sale-400">{errors.password}</p>}
        </div>

        <div>
          <label htmlFor="confirmPassword" className="mb-1 block text-sm font-medium text-ink">
            Confirm Password
          </label>
          <div className="flex items-center gap-2 rounded-lg border border-primary-100 px-3 py-2.5">
            <Lock size={16} className="text-ink-muted" />
            <input
              id="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange('confirmPassword')}
              placeholder="Re-enter your password"
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
          {errors.confirmPassword && (
            <p className="mt-1 text-xs text-sale-400">{errors.confirmPassword}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-primary-600"
        >
          Create Account
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-muted">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-primary-500 hover:underline">
          Log in
        </Link>
      </p>
    </AuthCard>
  )
}
