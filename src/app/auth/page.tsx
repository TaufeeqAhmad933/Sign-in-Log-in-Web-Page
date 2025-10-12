'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function AuthPage() {
  const [tab, setTab] = useState<'login' | 'signup' | 'forgot'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  // 🚀 Redirect logged-in users away from /auth
  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getUser()
      if (data.user) router.push('/dashboard')
    }
    checkSession()
  }, [router])

  // 🔑 Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage(null)
    setLoading(true)

    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)

    if (error) setMessage(`❌ ${error.message}`)
    else {
      setMessage('✅ Logged in successfully!')
      router.push('/dashboard')
    }
  }

  // 🆕 Sign Up
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage(null)
    setLoading(true)

    if (password !== confirmPassword) {
      setMessage('❌ Passwords do not match!')
      setLoading(false)
      return
    }

    const { error } = await supabase.auth.signUp({ email, password })
    setLoading(false)

    if (error) setMessage(`❌ ${error.message}`)
    else setMessage('✅ Signup successful! Please check your email to verify your account.')
  }

  // 🔁 Forgot Password
  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage(null)
    setLoading(true)

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    })

    setLoading(false)
    if (error) setMessage(`❌ ${error.message}`)
    else setMessage('✅ Password reset link sent to your email!')
  }

  // 🌐 Google Sign-In
  const handleGoogleSignIn = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/dashboard` },
    })

    if (error) console.error('Google login error:', error.message)
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-blue-50">
      <div className="bg-white p-8 rounded-2xl shadow-md w-96 text-center">
        <h1 className="text-2xl font-bold mb-6 text-blue-600">
          Shruthi Bandhu — Auth Portal
        </h1>

        {/* Tabs */}
        <div className="flex justify-between mb-6">
          {['login', 'signup', 'forgot'].map((t) => (
            <button
              key={t}
              onClick={() => {
                setTab(t as any)
                setMessage(null)
              }}
              className={`w-1/3 py-2 rounded-md font-semibold transition ${
                tab === t
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {t === 'login'
                ? 'Login'
                : t === 'signup'
                ? 'Sign Up'
                : 'Forgot'}
            </button>
          ))}
        </div>

        {/* Forms */}
        {tab === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg p-2"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-lg p-2"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>

            <div className="text-sm mt-2">
              <button
                type="button"
                onClick={() => setTab('forgot')}
                className="text-blue-500 hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <div className="my-6 border-t border-gray-300 relative">
              <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-white px-3 text-gray-500 text-sm">
                OR
              </span>
            </div>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
            >
              Continue with Google
            </button>
          </form>
        )}

        {tab === 'signup' && (
          <form onSubmit={handleSignup} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg p-2"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-lg p-2"
              required
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border rounded-lg p-2"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
            >
              {loading ? 'Creating...' : 'Sign Up'}
            </button>
          </form>
        )}

        {tab === 'forgot' && (
          <form onSubmit={handleForgotPassword} className="space-y-4">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg p-2"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
        )}

        {message && <p className="mt-4 text-sm">{message}</p>}
      </div>
    </div>
  )
}
