import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import { supabase } from '../lib/supabaseClient'

export default function SignInPage() {
    supabase.auth.getSession().then(({ data }) => {
  console.log('Session?', data.session)         // should be an object after sign-in
})

supabase.auth.getUser().then(({ data }) => {
  console.log('User?', data.user)               // should show the dummy user
})
  return (
    <div style={{ maxWidth: 420, margin: '40px auto' }}>
      <Auth
        supabaseClient={supabase}
        appearance={{ theme: ThemeSupa }}
        providers={[]} // add 'google' etc if configured
        redirectTo={window.location.origin}
      />
    </div>
  )
}
