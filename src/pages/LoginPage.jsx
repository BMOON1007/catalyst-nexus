import { useState } from 'react'
import { isSupabaseConfigured, supabase } from '../supabaseClient'

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)


  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-cyan-950/30 backdrop-blur">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Nexus Dashboard</p>
          <h1 className="mt-4 text-3xl font-semibold">Supabase is not configured yet</h1>
        </div>
      </div>
    )
  }
  

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const normalizedEmail = email.trim().toLowerCase()
      console.log('Attempting login with email:', normalizedEmail)

      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', normalizedEmail)
        // .maybeSingle()

        console.log('Login query result:', { data, error })
      if (error) throw error

      if (!data) {
        throw new Error('Email not found in users table')
      }

      onLogin(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-cyan-950/30 backdrop-blur">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Nexus Dashboard</p>
        <h1 className="mt-4 text-3xl font-semibold">Login with email</h1>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          Enter an email address.
        </p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-6 w-full rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
          />

          {error && <p className="text-red-500 mb-4">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full rounded-full bg-cyan-400 px-4 py-3 font-medium text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:bg-slate-500"
          >
            {loading ? 'Checking email...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  )
}