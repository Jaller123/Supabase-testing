import { Link, Outlet } from 'react-router-dom'
import { supabase } from './lib/supabaseClient'
import { useEffect, useState } from 'react'

export default function App() {
  const [email, setEmail] = useState<string | null>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null))
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setEmail(session?.user?.email ?? null)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  return (
    <>
      <nav style={{ display: 'flex', gap: 12, padding: 12, borderBottom: '1px solid #eee' }}>
        <Link to="/">Home</Link>
        <Link to="/posts">Posts</Link>
        {email ? (
          <>
            <span>Signed in as {email}</span>
            <button onClick={() => supabase.auth.signOut()}>Sign out</button>
          </>
        ) : (
          <Link to="/signin">Sign in</Link>
        )}
      </nav>
      <Outlet />
    </>
  )
}
