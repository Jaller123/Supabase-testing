import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

type Post = {
  id: number
  content: string
  created_at: string
}

export default function PostsPage() {
  const [content, setContent] = useState('')
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  async function loadPosts() {
    setLoading(true)
    const { data, error } = await supabase
      .from('posts')
      .select('id, content, created_at')
      .order('created_at', { ascending: false })
      .limit(25)
    if (error) console.error(error)
    setPosts(data ?? [])
    setLoading(false)
  }

  useEffect(() => { loadPosts() }, [])

  async function createPost() {
    // author_id is enforced by the Row Level Policy: we must provide it
    const { data: userData } = await supabase.auth.getUser()
    const authorId = userData.user?.id
    if (!authorId) return

    const { error } = await supabase
      .from('posts')
      .insert([{ author_id: authorId, content }])

    if (error) {
      alert(error.message)
    } else {
      setContent('')
      loadPosts()
    }
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Posts</h2>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <input
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Say something…"
          style={{ flex: 1 }}
        />
        <button onClick={createPost}>Post</button>
      </div>

      {loading ? <p>Loading…</p> : (
        <ul style={{ display: 'grid', gap: 8 }}>
          {posts.map(p => (
            <li key={p.id} style={{ border: '1px solid #eee', padding: 12 }}>
              <div>{p.content}</div>
              <small>{new Date(p.created_at).toLocaleString()}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
