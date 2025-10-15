import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function AuthPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function signUp() {
    setError(null)
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) setError(error.message)
  }
  async function signIn() {
    setError(null)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError(error.message)
  }

  return (
    <div className="space-y-3">
      <h1 className="text-xl font-semibold">Sign in / Sign up</h1>
      <input className="border p-2 w-full" placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="border p-2 w-full" placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      {error && <p className="text-red-600">{error}</p>}
      <div className="flex gap-2">
        <button className="border px-3 py-1" onClick={signIn}>Sign in</button>
        <button className="border px-3 py-1" onClick={signUp}>Sign up</button>
      </div>
    </div>
  )
}
